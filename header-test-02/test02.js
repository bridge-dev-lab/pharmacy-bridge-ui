const root=document.documentElement;
const labels={A:0,B:20,C:40};
function measure(){const h=document.getElementById('header').getBoundingClientRect();const s=document.getElementById('safe').getBoundingClientRect();const mode=root.dataset.mode||'A';document.getElementById('info').textContent=`\u8d77\u52d5: ${matchMedia('(display-mode: standalone)').matches||navigator.standalone?'Web app':'Browser'}
Extra offset: ${labels[mode]}px
Top spacer: ${s.height}px
Header top: ${h.top}px
Header height: ${h.height}px
Viewport: ${innerWidth} x ${innerHeight}px`;}
function select(mode){root.dataset.mode=mode;document.getElementById('mode').textContent=mode+'\uff1a\u8ffd\u52a0\u4f59\u767d '+labels[mode]+'px';document.querySelectorAll('button[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));measure();}
document.querySelectorAll('button[data-mode]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.mode)));document.getElementById('js').textContent='JS: test02';addEventListener('resize',measure);select('A');
