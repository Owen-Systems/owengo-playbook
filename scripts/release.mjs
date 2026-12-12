import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const host = 'playbook.owengo.space';
const service = 'owengo-playbook';
const wrangler = 'node_modules/wrangler/bin/wrangler.js';
const env = {...process.env, WRANGLER_HIDE_BANNER:'true'};
const config=env.LOCALAPPDATA && join(env.LOCALAPPDATA,'OwenGo-Playbook-CLI');
if (config && existsSync(config)) env.XDG_CONFIG_HOME=config;
function execute(cmd,args,quiet=false,extra={}) {
  const proc=spawnSync(cmd,args,{encoding:'utf8',stdio:quiet?'pipe':'inherit',env:{...env,...extra}});
  if(proc.status!==0) throw new Error('执行失败 '+args.slice(0,3).join(' ')+'。核对本地环境、登录与网络。');
  return proc.stdout?.trim();
}
const git=(...args)=>execute('git',args,true);
const node=(...args)=>execute(process.execPath,args);
const head=git('rev-parse','HEAD');
const settings=JSON.parse(readFileSync('wrangler.jsonc','utf8'));
assert.equal(settings.name,service);
assert.equal(settings.assets.directory,'./dist');
function checkSource(){
  assert.equal(git('branch','--show-current'),'main','仅从 main 发布');
  assert.equal(git('status','--porcelain'),'','工作区有未提交内容');
  assert.equal(git('rev-parse','HEAD'),head,'构建期间提交发生变化');
  assert.match(git('remote','get-url','origin'),/^https:\/\/github\.com\/Owen-Systems\/owengo-playbook(?:\.git)?$/i);
  assert.equal(git('-c','http.version=HTTP/1.1','ls-remote','origin','refs/heads/main').split(/\s/)[0],head,'本地与远端 main 不一致');
}
async function resolveAccount(){
  const {token}=JSON.parse(execute(process.execPath,[wrangler,'auth','token','--json'],true));
  if(!token) throw new Error('请先登录 Cloudflare');
  const query=async path=>{
    const res=await fetch('https://api.cloudflare.com/client/v4/'+path,{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(25000)});
    if(!res.ok) throw new Error('无法核实 Cloudflare 绑定，请检查登录状态和账号权限。HTTP '+res.status);
    return (await res.json()).result;
  };
  const zones=await query('zones?name=owengo.space');
  assert.equal(zones.length,1,'当前账号缺少目标域名');
  const id=zones[0].account.id;
  const domains=await query('accounts/'+id+'/workers/domains?hostname='+host);
  assert.ok(domains.some(row=>row.hostname===host && row.service===service),'正式域名绑定不匹配');
  return id;
}
if(process.argv[2]==='--login'){
  nodeLogin();
} else if(process.argv[2]==='--target'){
  await resolveAccount();
  console.log('已确认正式域名与 Worker 绑定',host,service);
} else {
  assert.equal(process.argv[2],'--publish','请用 npm run release 显式批准发布');
  assert.ok(!env.CI,'生产发布由本地人工启动');
  checkSource();
  const account=await resolveAccount();
  node(process.env.npm_execpath,'run','verify');
  node('scripts/check-ui.mjs');
  checkSource();
  const message='OwenGo Playbook '+head.slice(0,12);
  execute(process.execPath,[wrangler,'deploy','--config','wrangler.jsonc','--message',message],false,{CLOUDFLARE_ACCOUNT_ID:account});
  for(let i=1;i<=3;i++){
    try {node('scripts/check-live.mjs');break}
    catch(err){
      if(i===3) throw new Error('已发布但验收失败，请检查线上结果，必要时在 Cloudflare 恢复上一版本。');
      await new Promise(resolve=>setTimeout(resolve,10000));
    }
  }
}
function nodeLogin(){
  const override=config?{XDG_CONFIG_HOME:config}:{};
  execute(process.execPath,[wrangler,'login','--device','--browser=false','--scopes','account:read','user:read','workers_scripts:write','zone:read'],false,override);
}
