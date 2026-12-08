const canvas=document.getElementById('gameCanvas'),ctx=canvas.getContext('2d');
const el={score:document.getElementById('score'),best:document.getElementById('best'),combo:document.getElementById('combo'),time:document.getElementById('time'),lives:document.getElementById('lives'),power:document.getElementById('power'),gameOver:document.getElementById('gameOver'),difficulty:document.getElementById('difficultySelect'),shareMenu:document.getElementById('shareMenu'),finalScore:document.getElementById('finalScore'),newBest:document.getElementById('newBest'),shareScore:document.getElementById('shareScore')};
let score=0,combo=0,bestCombo=0,timer=60,lives=3,difficulty='',fruits=[],powerUps=[],particles=[],trail=[],running=false,raf=null,lastTime=0,spawnTimer=0,powerTimer=0,doubleUntil=0,slowUntil=0,missed=0;
let audioCtx=null;
function beep(freq,dur,type='sine'){ try{ audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)(); const t=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain(); o.connect(g); g.connect(audioCtx.destination); o.frequency.value=freq; o.type=type; g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.18,t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+dur); o.start(t); o.stop(t+dur); }catch(e){} }
function playSlice(){ beep(700,.12,'sawtooth'); } function playPower(){ beep(880,.2,'sine'); setTimeout(()=>beep(1320,.2,'sine'),80); } function playBomb(){ beep(120,.35,'square'); }
const SETTINGS={easy:{spawn:900,speed:1,points:1,bomb:0.06},medium:{spawn:700,speed:1.25,points:1,bomb:0.10},hard:{spawn:520,speed:1.5,points:1,bomb:0.15}};
const FRUITS=[{emoji:'🍎',points:10,color:'#ef4444'},{emoji:'🍌',points:20,color:'#facc15'},{emoji:'🍊',points:30,color:'#fb923c'},{emoji:'🍉',points:50,color:'#22c55e'},{emoji:'🍇',points:40,color:'#a855f7'}];
const POWERS=[{emoji:'💙',type:'double',label:'Double Points'},{emoji:'🐢',type:'slow',label:'Slow-Mo'},{emoji:'⏰',type:'time',label:'+5s'}];
function rand(a,b){ return a+Math.random()*(b-a); }
function spawn(){
  const s=SETTINGS[difficulty]||SETTINGS.easy;
  if(Math.random()<s.bomb){ fruits.push({x:rand(60,canvas.width-60),y:canvas.height+40,vx:rand(-1,1),vy:-rand(9,13)*s.speed,r:28,emoji:'💣',points:0,isBomb:true,rot:0}); return; }
  const f=FRUITS[Math.floor(Math.random()*FRUITS.length)];
  fruits.push({x:rand(60,canvas.width-60),y:canvas.height+40,vx:rand(-2.2,2.2),vy:-rand(9.5,13.5)*s.speed,r:rand(26,38),emoji:f.emoji,points:f.points,isBomb:false,rot:rand(0,6)});
  if(Math.random()<0.10){ const p=POWERS[Math.floor(Math.random()*POWERS.length)]; powerUps.push({x:rand(80,canvas.width-80),y:canvas.height+40,vx:rand(-1,1),vy:-rand(9,12)*s.speed,r:26,emoji:p.emoji,type:p.type,label:p.label}); }
}
function sliceAt(x,y){
  for(let i=fruits.length-1;i>=0;i--){ const f=fruits[i],dx=f.x-x,dy=f.y-y; if(Math.hypot(dx,dy)<f.r+18){ fruits.splice(i,1); if(f.isBomb){ lives--; playBomb(); burst(f.x,f.y,'#333'); combo=0; if(lives<=0) return endGame(); } else { const mult=(Date.now()<doubleUntil)?2:1; combo++; bestCombo=Math.max(bestCombo,combo); const gained=f.points*mult*(1+Math.floor(combo/5)*0.5); score+=Math.round(gained); playSlice(); burst(f.x,f.y,f.emoji); } } }
  for(let i=powerUps.length-1;i>=0;i--){ const p=powerUps[i]; if(Math.hypot(p.x-x,p.y-y)<p.r+18){ powerUps.splice(i,1); playPower(); if(p.type==='double'){ doubleUntil=Date.now()+8000; el.power.textContent='💙 Double ×8s'; } if(p.type==='slow'){ slowUntil=Date.now()+6000; el.power.textContent='🐢 Slow ×6s'; } if(p.type==='time'){ timer=Math.min(99,timer+5); el.power.textContent='⏰ +5s'; } burst(p.x,p.y,p.emoji); } }
}
function burst(x,y,what){ for(let i=0;i<14;i++) particles.push({x,y,vx:rand(-4,4),vy:rand(-5,1),life:1,what}); }
function update(dt){
  const slow=Date.now()<slowUntil?0.45:1;
  spawnTimer+=dt; if(spawnTimer>(SETTINGS[difficulty].spawn||900)){ spawnTimer=0; spawn(); }
  const gravity=0.28*slow;
  for(let i=fruits.length-1;i>=0;i--){ const f=fruits[i]; f.vy+=gravity; f.x+=f.vx*slow; f.y+=f.vy*slow; f.rot+=0.05; if(f.y>canvas.height+60){ fruits.splice(i,1); if(!f.isBomb){ missed++; combo=0; if(missed>=3){ missed=0; lives--; if(lives<=0) return endGame(); } } } }
  for(let i=powerUps.length-1;i>=0;i--){ const p=powerUps[i]; p.vy+=gravity; p.x+=p.vx*slow; p.y+=p.vy*slow; if(p.y>canvas.height+60) powerUps.splice(i,1); }
  for(let i=particles.length-1;i>=0;i--){ const pt=particles[i]; pt.x+=pt.vx; pt.y+=pt.vy; pt.vy+=0.2; pt.life-=0.04; if(pt.life<=0) particles.splice(i,1); }
  if(trail.length>18) trail.shift();
}
function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  const g=ctx.createLinearGradient(0,0,0,canvas.height); g.addColorStop(0,'#aee7ff'); g.addColorStop(1,'#e0f7ff'); ctx.fillStyle=g; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#7c5a2e'; ctx.fillRect(0,canvas.height-18,canvas.width,18);
  ctx.font='28px Arial'; ctx.textAlign='center';
  fruits.forEach(f=>{ ctx.save(); ctx.translate(f.x,f.y); ctx.rotate(f.rot); ctx.fillText(f.emoji,0,10); ctx.restore(); });
  powerUps.forEach(p=>{ ctx.save(); ctx.translate(p.x,p.y); ctx.fillText(p.emoji,0,10); ctx.restore(); });
  particles.forEach(pt=>{ ctx.globalAlpha=Math.max(pt.life,0); ctx.font='18px Arial'; ctx.fillText(typeof pt.what==='string'&&pt.what.length<=2?pt.what:'✦',pt.x,pt.y); ctx.globalAlpha=1; });
  if(trail.length>1){ ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(trail[0].x,trail[0].y); trail.forEach(p=>ctx.lineTo(p.x,p.y)); ctx.stroke(); }
  ctx.fillStyle='#0f1f14'; ctx.font='bold 20px Arial'; ctx.textAlign='left'; ctx.fillText(`Score: ${score}`,12,30); ctx.fillText(`Combo: ×${combo}`,12,56); ctx.fillText(`Time: ${Math.ceil(timer)}`,12,82);
}
function loop(ts){
  if(!running) return;
  const dt=Math.min(ts-lastTime||16,50); lastTime=ts;
  update(dt); draw();
  timer-=dt/1000; if(timer<=0){ timer=0; return endGame(); }
  if(Date.now()>doubleUntil&&Date.now()>slowUntil&&el.power.textContent.includes('Double')){} // keep label until next power
  updateHUD(); raf=requestAnimationFrame(loop);
}
function updateHUD(){ el.score.textContent=score; el.best.textContent=best; el.combo.textContent='×'+combo; el.time.textContent=Math.ceil(timer); el.lives.textContent='❤️'.repeat(Math.max(lives,0))||'💀'; }
function startGame(level){
  difficulty=level; score=0; combo=0; bestCombo=0; timer=60; lives=3; missed=0; fruits=[]; powerUps=[]; particles=[]; trail=[]; doubleUntil=0; slowUntil=0; el.power.textContent='—';
  el.difficulty.hidden=true; el.gameOver.hidden=true; el.shareMenu.hidden=true; running=true; lastTime=0; updateHUD(); cancelAnimationFrame(raf); raf=requestAnimationFrame(loop);
}
function endGame(){
  running=false; cancelAnimationFrame(raf); el.finalScore.textContent=score; el.shareScore.textContent=score;
  const oldBest=Number(localStorage.getItem('fruit-best')||0); best=Math.max(oldBest,score); localStorage.setItem('fruit-best',best); el.newBest.hidden=!(score>oldBest&&score>0); el.best.textContent=best; el.gameOver.hidden=false;
}
let best=Number(localStorage.getItem('fruit-best')||0); el.best.textContent=best;
function pos(e){ const r=canvas.getBoundingClientRect(); const t=e.touches?e.touches[0]:e; return {x:(t.clientX-r.left)*canvas.width/r.width,y:(t.clientY-r.top)*canvas.height/r.height}; }
let dragging=false;
canvas.addEventListener('pointerdown',e=>{ if(!running) return; dragging=true; const p=pos(e); trail=[p]; sliceAt(p.x,p.y); });
canvas.addEventListener('pointermove',e=>{ if(!dragging||!running) return; const p=pos(e); trail.push(p); sliceAt(p.x,p.y); });
window.addEventListener('pointerup',()=>dragging=false);
document.getElementById('easyBtn').onclick=()=>startGame('easy');
document.getElementById('mediumBtn').onclick=()=>startGame('medium');
document.getElementById('hardBtn').onclick=()=>startGame('hard');
document.getElementById('playAgain').onclick=()=>{ el.gameOver.hidden=true; el.difficulty.hidden=false; };
document.getElementById('shareBtn').onclick=()=>{ el.shareMenu.hidden=false; };
document.getElementById('closeShare').onclick=()=>{ el.shareMenu.hidden=true; };
function shareText(){ return `I scored ${score} points in Fruit Silencer! 🍉 Can you beat me?`; }
document.getElementById('shareNearby').onclick=async()=>{ if(navigator.share){ try{ await navigator.share({title:'Fruit Silencer Game',text:shareText(),url:location.href}); }catch(e){} } else alert('Web Share not supported on this device — use one of the other share buttons.'); };
document.getElementById('shareEmail').onclick=()=>{ location.href=`mailto:?subject=${encodeURIComponent('Fruit Silencer Game Score')}&body=${encodeURIComponent(shareText()+' '+location.href)}`; };
document.getElementById('shareFacebook').onclick=()=>window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}`,'_blank');
document.getElementById('shareTwitter').onclick=()=>window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText())}&url=${encodeURIComponent(location.href)}`,'_blank');
document.getElementById('shareWhatsApp').onclick=()=>window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText()+' '+location.href)}`,'_blank');
document.getElementById('year').textContent=new Date().getFullYear();
draw();
