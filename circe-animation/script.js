// KarthikCodingSolutions - Circle Animation Level 3 (Fixed + Enhanced)
const container=document.getElementById('circleContainer');
const stage=document.getElementById('stage');
const canvas=document.getElementById('trailCanvas'), ctx=canvas.getContext('2d');
let angle=0, speed=0.05, paused=false, is3D=false, isPhysics=false, showTrail=true, showParticles=true, mouseAttract=true;
let gravity=0.02, radiusScale=1, count=12, directionMode='1';
let cards=[], particles=[], mouse={x:-999,y:-999};
let audioCtx=null, soundOn=false;

const themes={ rainbow:i=>`hsl(${i*30},90%,55%)`, neon:i=>`hsl(${260+i*12},95%,60%)`, ocean:i=>`hsl(${180+i*10},85%,50%)`, sunset:i=>`hsl(${10+i*14},90%,55%)` };
let themeName='rainbow';

function resizeCanvas(){ const r=stage.getBoundingClientRect(); canvas.width=r.width; canvas.height=r.height; }
function buildCards(){
  container.innerHTML=''; cards=[];
  for(let i=0;i<count;i++){
    const card=document.createElement('div'); card.className='card';
    const c=document.createElement('div'); c.className='circle'; c.textContent=i+1; c.style.background=themes[themeName](i);
    card.appendChild(c); container.appendChild(card);
    cards.push({el:card, offset:(i/count)*Math.PI*2, ring:i%3, vx:0, vy:0, x:0, y:0});
  }
  buildParticles();
}
function buildParticles(){
  container.querySelectorAll('.particle').forEach(p=>p.remove()); particles=[];
  if(!showParticles) return;
  for(let i=0;i<80;i++){ const p=document.createElement('div'); p.className='particle'; p.style.background=`hsl(${Math.random()*360},90%,60%)`; container.appendChild(p); particles.push({el:p, x:Math.random()*stage.clientWidth, y:Math.random()*stage.clientHeight, vx:(Math.random()-.5)*1.2, vy:(Math.random()-.5)*1.2}); }
}
// Web Audio - no mp3 file needed (fixes old bug where sound.mp3 404)
function beep(){ if(!soundOn) return; try{ audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)(); const o=audioCtx.createOscillator(), g=audioCtx.createGain(); o.frequency.value=300+Math.random()*400; o.type='sine'; g.gain.value=0.04; o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+0.12); }catch(e){} }
function burst(x,y){
  for(let i=0;i<18;i++){ const p=document.createElement('div'); p.className='particle'; p.style.background=`hsl(${Math.random()*360},100%,60%)`; container.appendChild(p); particles.push({el:p,x,y,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6-2,life:60}); }
  beep();
}
let lastTime=performance.now(), frames=0, fpsTime=0;
function animate(now){
  requestAnimationFrame(animate);
  const dt=Math.min((now-lastTime)/16.6,2); lastTime=now;
  frames++; fpsTime+=now-(fpsTime?0:now); // fps calc below
  if(now-fpsTime>500){ /* placeholder */ }
  if(paused) return;
  const rect=stage.getBoundingClientRect(), cx=rect.width/2, cy=rect.height/2, base=Math.min(rect.width,rect.height)/3*radiusScale;
  angle+=speed*dt*(directionMode==='-1'?-1:1);
  // Trails: fade canvas instead of clearing (creates trail)
  if(showTrail){ ctx.fillStyle='rgba(11,7,26,0.18)'; ctx.fillRect(0,0,canvas.width,canvas.height); } else ctx.clearRect(0,0,canvas.width,canvas.height);
  cards.forEach((c,i)=>{
    let dir = directionMode==='mixed' ? (i<count/2?1:-1) : 1;
    let targetX=cx+Math.cos(angle*dir+c.offset)*(base+c.ring*22);
    let targetY=cy+Math.sin(angle*dir+c.offset)*(base+c.ring*22);
    if(mouseAttract && mouse.x>0){ targetX+=(mouse.x-targetX)*0.02; targetY+=(mouse.y-targetY)*0.02; }
    if(isPhysics){ // simple spring + gravity
      c.vx=(c.vx+(targetX-c.x)*0.08)*0.92; c.vy=(c.vy+(targetY-c.y)*0.08+gravity*8)*0.92; c.x+=c.vx*dt; c.y+=c.vy*dt;
    } else { c.x=targetX; c.y=targetY; }
    if(c.x===0&&c.y===0){c.x=targetX;c.y=targetY;}
    const pulse=1+Math.sin(angle*2+i)*0.08;
    c.el.style.left=(c.x-32)+'px'; c.el.style.top=(c.y-32)+'px';
    c.el.style.transform=`scale(${pulse}) ${is3D?`rotateX(${angle*30}deg) rotateY(${angle*30}deg)`:''}`;
    if(showTrail){ ctx.beginPath(); ctx.arc(c.x,c.y,3,0,Math.PI*2); ctx.fillStyle=c.el.querySelector('.circle').style.background; ctx.fill(); }
  });
  particles.forEach((p,idx)=>{
    p.x+=p.vx*dt; p.y+=p.vy*dt+gravity*dt; if(p.life!==undefined){ p.life--; if(p.life<=0){ p.el.remove(); particles.splice(idx,1); return; } }
    if(p.x<0||p.x>rect.width) p.vx*=-1; if(p.y<0||p.y>rect.height) p.vy*=-1;
    p.el.style.left=p.x+'px'; p.el.style.top=p.y+'px';
  });
  // FPS
  if(!animate._last) animate._last=now; animate._frames=(animate._frames||0)+1;
  if(now-animate._last>=500){ const fps=Math.round(animate._frames*1000/(now-animate._last)); document.getElementById('fps').textContent=fps+' FPS'; document.getElementById('status').textContent=`${count} circles • ${particles.length} particles • ${fps} FPS`; animate._last=now; animate._frames=0; }
}
// Controls - FIXED: no nested listeners, slider not overridden by mousemove
document.getElementById('speed').addEventListener('input',e=>{ speed=parseFloat(e.target.value); document.getElementById('speedVal').textContent=speed.toFixed(3); });
document.getElementById('count').addEventListener('input',e=>{ count=+e.target.value; document.getElementById('countVal').textContent=count; buildCards(); });
document.getElementById('radius').addEventListener('input',e=>{ radiusScale=e.target.value/100; document.getElementById('radiusVal').textContent=e.target.value+'%'; });
document.getElementById('direction').addEventListener('change',e=>{ directionMode=e.target.value; });
document.getElementById('theme').addEventListener('change',e=>{ themeName=e.target.value; buildCards(); });
document.getElementById('toggle-sound').addEventListener('change',e=>{ soundOn=e.target.checked; if(soundOn) beep(); });
document.getElementById('toggle-3d').addEventListener('change',e=>{ is3D=e.target.checked; });
document.getElementById('toggle-physics').addEventListener('change',e=>{ isPhysics=e.target.checked; gravity=isPhysics?0.08:0.02; });
document.getElementById('toggle-trail').addEventListener('change',e=>{ showTrail=e.target.checked; if(!showTrail) ctx.clearRect(0,0,canvas.width,canvas.height); });
document.getElementById('toggle-particles').addEventListener('change',e=>{ showParticles=e.target.checked; buildParticles(); });
document.getElementById('toggle-mouse').addEventListener('change',e=>{ mouseAttract=e.target.checked; });
document.getElementById('burstBtn').onclick=()=>{ const r=stage.getBoundingClientRect(); burst(r.width/2,r.height/2); };
document.getElementById('pauseBtn').onclick=e=>{ paused=!paused; e.target.textContent=paused?'▶ Resume':'⏸ Pause'; };
document.getElementById('resetBtn').onclick=()=>{ angle=0; speed=0.05; document.getElementById('speed').value=0.05; document.getElementById('speedVal').textContent='0.050'; buildCards(); };
document.getElementById('shuffleBtn').onclick=()=>{ themeName=['rainbow','neon','ocean','sunset'][Math.floor(Math.random()*4)]; document.getElementById('theme').value=themeName; buildCards(); };
document.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{
  const p=b.dataset.preset;
  if(p==='calm'){ speed=0.02; document.getElementById('speed').value=0.02; isPhysics=false; document.getElementById('toggle-physics').checked=false; }
  if(p==='party'){ speed=0.1; document.getElementById('speed').value=0.1; burst(stage.clientWidth/2,stage.clientHeight/2); }
  if(p==='chaos'){ speed=0.14; document.getElementById('speed').value=0.14; isPhysics=true; document.getElementById('toggle-physics').checked=true; gravity=0.08; }
  document.getElementById('speedVal').textContent=speed.toFixed(3);
});
stage.addEventListener('mousemove',e=>{ const r=stage.getBoundingClientRect(); mouse.x=e.clientX-r.left; mouse.y=e.clientY-r.top; });
stage.addEventListener('mouseleave',()=>{ mouse.x=-999; mouse.y=-999; });
stage.addEventListener('click',e=>{ const r=stage.getBoundingClientRect(); burst(e.clientX-r.left,e.clientY-r.top); });
stage.addEventListener('touchmove',e=>{ const r=stage.getBoundingClientRect(); const t=e.touches[0]; mouse.x=t.clientX-r.left; mouse.y=t.clientY-r.top; },{passive:true});
document.addEventListener('keydown',e=>{ if(e.code==='Space'){ e.preventDefault(); document.getElementById('pauseBtn').click(); } if(e.key.toLowerCase()==='b') burst(stage.clientWidth/2,stage.clientHeight/2); });
document.getElementById('themeBtn').onclick=()=>{ document.body.classList.toggle('light'); document.getElementById('themeBtn').textContent=document.body.classList.contains('light')?'☀️ Light':'🌙 Dark'; };
window.addEventListener('resize',()=>{ resizeCanvas(); }); // FIXED: no duplicate RAF call
resizeCanvas(); buildCards(); requestAnimationFrame(animate);
