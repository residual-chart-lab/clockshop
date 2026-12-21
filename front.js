(()=>{const el=id=>document.getElementById(id);
function lang(){const en=el('welcome-ja').hidden;el('front').classList.toggle('en',en);el('ai').href='readme.html#'+(en?'en':'ja')}
showWelcome('ja');lang();el('welcome-controls').addEventListener('click',lang);
const buttons=document.querySelectorAll('[data-angle]');let angle=270;
buttons.forEach(b=>b.onclick=()=>{angle+=((+b.dataset.angle-angle%360+540)%360)-180;el('blue').style.transform='rotate('+angle+'deg)';buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))});
function tick(){const d=new Date(),s=d.getSeconds(),m=d.getMinutes()+s/60;
for(const [id,a] of [['hours',(d.getHours()+m/60)*30],['minutes',6*m],['seconds',6*s]])el(id).setAttribute('transform','rotate('+a+' 200 222)')}
tick();setInterval(tick,500)})();
