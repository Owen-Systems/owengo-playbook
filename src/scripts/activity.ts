// Only dispatch coarse actions within this document. No storage, request, URL or input value.
const section = location.pathname.split('/')[2];
const group = ['tools','templates','chapters','troubleshooting'].includes(section) ? section : 'other';
const emit = (action:string) => window.dispatchEvent(new CustomEvent('playbook:action',{detail:{group,action}}));
let started = false;
function start(target:Element) {
  if (!started && target.closest('.owen-tool')) {
    started = true;
    emit('tool_start');
  }
}
document.addEventListener('input', e => start(e.target as Element));
document.addEventListener('click', e => {
  const el = e.target as Element;
  start(el);
  if (el.closest('a[download], a[href^="/downloads/"], [data-save]')) emit('download_click');
  if (el.closest('a[href^="/b2b-meta-ads/tools/"]')) emit('tool_link');
  if (el.closest('a[href^="https://owengo.space"]')) emit('contact_click');
  if (el.closest('a[href^="https://audit.owengo.space"]')) emit('audit_click');
  if (el.closest('a[href^="https://speak.owengo.space"]')) emit('speak_click');
  if (el.closest('.expressive-code .copy button')) emit('code_copy_click');
});
document.addEventListener('playbook:copied',()=>emit('copy_success'));
