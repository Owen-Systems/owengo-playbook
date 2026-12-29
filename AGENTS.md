# AGENTS.md — owengo-playbook 仓库铁律

站点：**OWENGO. Playbook**（`https://playbook.owengo.space`，第一册 `/b2b-meta-ads/`）。写作章节模板与完整目录职责地图已迁移至 `.agents/skills/playbook-authoring/SKILL.md`，改写或新增内容时按需加载。

## 五条核心铁律

1. **严禁编造数据与案例**
   - 禁止捏造/推算未实测指标（CPM/CTR/CPC/CPL/CPQL/回复率/ROAS）及 AI/PS 伪造后台截图。
   - 空槽位显式保留 `[Pending: 待补充真实脱敏素材]` 或 `[待补充实盘数据]`；SOP 初始预算/阈值必须标注为“参考阈值，实盘需校准”。
2. **实盘数据隔离（`[Observed]`）与脱敏**
   - 真实数据必带 `[Observed]`、观测窗口、样本量与适用前提。
   - 发布前清除 Ad Account/BM/Dataset/Pixel/真实 Post ID、真实厂名/域名/邮箱/手机号/客户姓名/LinkedIn 与聊天明文。
   - 严禁 `git add -f` 提交 `*.docx` 原始草稿。
3. **实质性更新三处同步**
   - 更新 `src/content/docs/b2b-meta-ads/changelog.md` 顶部版本记录；
   - 同步 `src/content/docs/index.mdx` 与分册总览页版本号/日期；
   - 路由变更时同步 `public/llms.txt`。
4. **构建与断链红线**
   - 交付前必跑 `npm run verify`（退出码 `0`），确保 Content Collections Schema 与站内链接零断链。
   - 站内引用统一使用**带尾斜杠的根相对路径**（如 `/b2b-meta-ads/chapters/01-algorithm-and-mindset/`）。
5. **风格与审批边界**
   - 简体中文为主（英文文案/字段/参数除外），遵循全局技能 `owengo-brand-system`（`#f3f6f5` / `#162322` / `#236b5e` / `#7ec9ba`），去营销感。
   - 未经明确授权，严禁修改 `https://playbook.owengo.space`、接入付费统计/CRM、执行 `wrangler deploy` 或 `git push`。

## 校验与发布命令（使用 `wrangler`，非 `cf`）
- 静态构建与全站校验：`npm run verify`
- UI 交互校验（Playwright）：`npm run check:ui`（如本地端口被环境拦截，须如实说明并改用 `npm run verify` + 部署后 `check:live`）
- 线上验收：`npm run check:live`
- 审批后发布：`npm run release` 或 `npx wrangler deploy`

## 按需加载
- 章节四段式样板（对照 `chapters/04-conditional-lead-form.md`）与目录职责地图：`.agents/skills/playbook-authoring/SKILL.md`
- 品牌视觉与跨站互链：`~/.agents/skills/owengo-brand-system/SKILL.md`
