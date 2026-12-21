(()=>{const el=id=>document.getElementById(id);
const buttons=document.querySelectorAll('[data-angle]');let angle=270;
buttons.forEach(b=>b.onclick=()=>{angle+=((+b.dataset.angle-angle%360+540)%360)-180;el('blue').style.transform='rotate('+angle+'deg)';buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))});
function tick(){const d=new Date(),s=d.getSeconds(),m=d.getMinutes()+s/60;
for(const [id,a] of [['hours',(d.getHours()+m/60)*30],['minutes',6*m],['seconds',6*s]])el(id).setAttribute('transform','rotate('+a+' 200 222)')}
tick();setInterval(tick,500)})();
