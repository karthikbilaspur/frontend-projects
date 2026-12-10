
// ===== Tabs + language =====
document.querySelectorAll('.tab-btn').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); document.getElementById('tab-'+b.dataset.tab).classList.add('active');
}));
let languageSelect=document.getElementById('language-select');
function lang(){return languageSelect.value}
const translations={en:{title:'Timer Dashboard',addTimer:'Add Timer'},fr:{title:'Tableau de bord de minuterie',addTimer:'Ajouter une minuterie'},es:{title:'Panel de temporizador',addTimer:'Añadir temporizador'}};
languageSelect.addEventListener('change',()=>{document.getElementById('title').innerText=translations[lang()].title;document.getElementById('add-timer-button').innerText=translations[lang()].addTimer;updateDisplaySingle(duration);});
// ===== TIMER STUDIO =====
let duration=0,intervalId=null,lapCount=0;
let display=document.getElementById('timer-display'),startButton=document.getElementById('start-button'),stopButton=document.getElementById('stop-button'),resetButton=document.getElementById('reset-button'),durationInput=document.getElementById('duration-input'),lapButton=document.getElementById('lap-button'),lapList=document.getElementById('lap-list');
startButton.addEventListener('click',startCountdown);stopButton.addEventListener('click',stopCountdown);resetButton.addEventListener('click',resetCountdown);lapButton.addEventListener('click',lap);
function startCountdown(){if(intervalId)return;const v=parseInt(durationInput.value);if(!isNaN(v)&&v>0)duration=v;if(isNaN(duration)||duration<=0){alert('Please enter a valid duration');return;}intervalId=setInterval(()=>{duration--;updateDisplaySingle(duration);if(duration<=0){clearInterval(intervalId);intervalId=null;alert(getAlertText());resetCountdown();}},1000);startButton.disabled=true;stopButton.disabled=false;resetButton.disabled=false;}
function stopCountdown(){clearInterval(intervalId);intervalId=null;startButton.disabled=false;stopButton.disabled=true;}
function resetCountdown(){clearInterval(intervalId);intervalId=null;duration=0;updateDisplaySingle(duration);startButton.disabled=false;stopButton.disabled=true;resetButton.disabled=true;durationInput.value='';lapList.innerHTML='';lapCount=0;}
function lap(){if(duration<=0&&!intervalId)return;lapCount++;let li=document.createElement('li');li.textContent=getLapText();lapList.appendChild(li);}
function fmt(m,s){return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}
function updateDisplaySingle(t){let m=Math.floor(t/60),s=t%60;if(lang()==='fr')display.innerText=String(m).padStart(2,'0')+' minutes et '+String(s).padStart(2,'0')+' secondes';else if(lang()==='es')display.innerText=String(m).padStart(2,'0')+' minutos y '+String(s).padStart(2,'0')+' segundos';else display.innerText=fmt(m,s);}
function getLapText(){let m=Math.floor(duration/60),s=duration%60;if(lang()==='fr')return 'Tour '+lapCount+': '+String(m).padStart(2,'0')+' minutes et '+String(s).padStart(2,'0')+' secondes';if(lang()==='es')return 'Vuelta '+lapCount+': '+String(m).padStart(2,'0')+' minutos y '+String(s).padStart(2,'0')+' segundos';return 'Lap '+lapCount+': '+fmt(m,s);}
function getAlertText(){return lang()==='fr'?'Compte a rebours termine!':lang()==='es'?'Cuenta atras terminada!':'Countdown finished!';}
// Dashboard - multiple timers
let timerContainer=document.getElementById('timer-container'),addTimerButton=document.getElementById('add-timer-button'),timers=[];
addTimerButton.addEventListener('click',addTimer);
function addTimer(){let id=timers.length;let div=document.createElement('div');div.className='timer-card';div.innerHTML='<input type="text" placeholder="Timer Label"><input type="number" placeholder="Duration in seconds"><p>00:00</p><div class="row"><button class="btn primary">Start</button><button class="btn" disabled>Stop</button><button class="btn ghost" disabled>Reset</button></div>';timerContainer.appendChild(div);let t={id,duration:0,intervalId:null,display:div.querySelector('p'),durationInput:div.querySelectorAll('input')[1],startButton:div.querySelectorAll('button')[0],stopButton:div.querySelectorAll('button')[1],resetButton:div.querySelectorAll('button')[2]};t.startButton.addEventListener('click',()=>startTimer(id));t.stopButton.addEventListener('click',()=>stopTimer(id));t.resetButton.addEventListener('click',()=>resetTimer(id));timers.push(t);}
function startTimer(id){let t=timers.find(x=>x.id===id);if(t.intervalId)return;const v=parseInt(t.durationInput.value);if(!isNaN(v)&&v>0)t.duration=v;if(isNaN(t.duration)||t.duration<=0){alert('Please enter a valid duration');return;}t.intervalId=setInterval(()=>{t.duration--;updateDisplay(t);if(t.duration<=0){clearInterval(t.intervalId);t.intervalId=null;alert('Countdown finished!');resetTimer(id);}},1000);t.startButton.disabled=true;t.stopButton.disabled=false;t.resetButton.disabled=false;}
function stopTimer(id){let t=timers.find(x=>x.id===id);clearInterval(t.intervalId);t.intervalId=null;t.startButton.disabled=false;t.stopButton.disabled=true;}
function resetTimer(id){let t=timers.find(x=>x.id===id);clearInterval(t.intervalId);t.intervalId=null;t.duration=0;updateDisplay(t);t.startButton.disabled=false;t.stopButton.disabled=true;t.resetButton.disabled=true;t.durationInput.value='';}
function updateDisplay(t){let m=Math.floor(t.duration/60),s=t.duration%60;t.display.innerText=fmt(m,s);}
// ===== BULLET / ENEMY / TOWER (merged, no modules, no require) =====
class Bullet{constructor(x,y,tx,ty,speed,damage){this.x=x;this.y=y;this.targetX=tx;this.targetY=ty;this.speed=speed;this.damage=damage;this.trail=[];this.dead=false;}
 draw(ctx){ctx.fillStyle='green';ctx.fillRect(this.x,this.y,5,5);for(let i=0;i<this.trail.length;i++){ctx.fillStyle='rgba(0,255,0,'+(1-i/this.trail.length)+')';ctx.fillRect(this.trail[i].x,this.trail[i].y,5,5);}}
 update(){let dx=this.targetX-this.x,dy=this.targetY-this.y,a=Math.atan2(dy,dx);this.trail.push({x:this.x,y:this.y});if(this.trail.length>10)this.trail.shift();this.x+=Math.cos(a)*this.speed;this.y+=Math.sin(a)*this.speed;}}
class Enemy{constructor(x,y,type){this.x=x;this.y=y;this.type=type;this.speed=type==='fast'?3:type==='slow'?1:2;this.health=type==='fast'?5:type==='slow'?10:7;this.maxHealth=this.health;}
 draw(ctx){ctx.fillStyle='red';ctx.fillRect(this.x,this.y,20,20);ctx.font='12px Arial';ctx.fillStyle='black';ctx.textAlign='center';ctx.fillText(this.type,this.x+10,this.y+22);ctx.fillStyle='green';ctx.fillRect(this.x,this.y-10,20*(this.health/this.maxHealth),5);}
 update(){this.x+=this.speed;}}
class Tower{constructor(x,y,type){this.x=x;this.y=y;this.type=type;this.range=type==='sniper'?150:type==='machineGun'?50:100;this.damage=type==='sniper'?5:type==='machineGun'?1:3;this.bulletSpeed=type==='sniper'?10:type==='machineGun'?5:7;this.firingRate=type==='sniper'?1000:type==='machineGun'?100:500;this.lastFired=0;this.level=1;}
 draw(ctx){ctx.fillStyle='blue';ctx.fillRect(this.x-10,this.y-10,20,20);ctx.font='12px Arial';ctx.fillStyle='black';ctx.textAlign='center';ctx.fillText(this.type,this.x,this.y+24);ctx.fillText('Lv '+this.level,this.x,this.y+38);ctx.beginPath();ctx.arc(this.x,this.y,this.range,0,Math.PI*2);ctx.strokeStyle='rgba(0,0,255,0.15)';ctx.stroke();}
 shoot(enemies,now){if(now-this.lastFired<this.firingRate)return null;for(let e of enemies){let d=Math.hypot(this.x-e.x,this.y-e.y);if(d<=this.range){this.lastFired=now;return new Bullet(this.x,this.y,e.x+10,e.y+10,this.bulletSpeed,this.damage);}}return null;}}
// ===== TOWER DEFENSE GAME =====
const canvas=document.getElementById('canvas'),ctx=canvas.getContext('2d');
let towers=[],enemies=[],bullets=[],score=0,health=100,level=1,wave=0,waveActive=false,spawnQueue=0,lastSpawn=0,lastTime=0,waveStart=0,defenseOver=false,selectedTower='sniper';
document.querySelectorAll('.tower-pick').forEach(b=>b.addEventListener('click',()=>{selectedTower=b.dataset.type;document.querySelectorAll('.tower-pick').forEach(x=>x.classList.remove('active'));b.classList.add('active');}));
canvas.addEventListener('click',e=>{if(defenseOver)return;let r=canvas.getBoundingClientRect();towers.push(new Tower(e.clientX-r.left,e.clientY-r.top,selectedTower));});
document.getElementById('start-wave').addEventListener('click',()=>{if(waveActive||defenseOver)return;wave++;waveActive=true;spawnQueue=5+wave*2;waveStart=performance.now();document.getElementById('defense-msg').textContent='Wave '+wave+' incoming!';});
document.getElementById('defense-reset').addEventListener('click',()=>{towers=[];enemies=[];bullets=[];score=0;health=100;level=1;wave=0;waveActive=false;defenseOver=false;document.getElementById('defense-msg').textContent='Place towers, then start a wave.';});
function defenseLoop(now){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if(waveActive && spawnQueue>0 && now-lastSpawn>900){let types=['fast','slow','normal'];enemies.push(new Enemy(0,Math.random()*(canvas.height-50),types[Math.floor(Math.random()*types.length)]));spawnQueue--;lastSpawn=now;}
  if(waveActive && spawnQueue===0 && enemies.length===0){waveActive=false;level++;document.getElementById('defense-msg').textContent='Wave cleared! Level '+level+'. Start the next wave.';}
  for(let t of towers){t.draw(ctx);let b=t.shoot(enemies,now);if(b)bullets.push(b);}
  // enemies - iterate backwards so splice is safe
  for(let i=enemies.length-1;i>=0;i--){let e=enemies[i];e.draw(ctx);e.update();if(e.x>canvas.width){enemies.splice(i,1);health-=10;if(health<=0){health=0;defenseOver=true;waveActive=false;document.getElementById('defense-msg').textContent='Game Over! Press Reset Defense.';}}}
  for(let i=bullets.length-1;i>=0;i--){let b=bullets[i];b.draw(ctx);b.update();if(b.x<0||b.x>canvas.width||b.y<0||b.y>canvas.height){bullets.splice(i,1);continue;}for(let j=enemies.length-1;j>=0;j--){let e=enemies[j];if(Math.hypot(b.x-(e.x+10),b.y-(e.y+10))<14){e.health-=b.damage;bullets.splice(i,1);if(e.health<=0){score+=10;enemies.splice(j,1);}break;}}}
  document.getElementById('score').textContent=score;document.getElementById('health').textContent=health;document.getElementById('level').textContent=level;document.getElementById('wave').textContent=wave;
  let wt=waveActive?Math.floor((now-waveStart)/1000):0;document.getElementById('wave-time').textContent=fmt(Math.floor(wt/60),wt%60);
  requestAnimationFrame(defenseLoop);
}
requestAnimationFrame(defenseLoop);
// ===== TOWER BUILDER =====
let bScore=0,bLevel=1,bHigh=Number(localStorage.getItem('builderHigh')||0),bWidth=100,bLeft=110,bTop=460,bDir=1,bPlaying=false,bStartTime=0,bTimer=null,moving=document.getElementById('moving-block'),towerEl=document.getElementById('tower');
document.getElementById('b-high').textContent=bHigh;
function builderTick(){if(!bPlaying)return;let area=document.getElementById('builder-area');bLeft+=bDir*3;if(bLeft<=0){bLeft=0;bDir=1;}if(bLeft>=220){bLeft=220;bDir=-1;}moving.style.left=bLeft+'px';moving.style.width=bWidth+'px';moving.style.background=document.getElementById('block-color').value;requestAnimationFrame(builderTick);}
document.getElementById('builder-start').addEventListener('click',()=>{bScore=0;bLevel=1;bWidth=100;bLeft=110;bPlaying=true;bStartTime=Date.now();towerEl.innerHTML='';clearInterval(bTimer);bTimer=setInterval(()=>{let t=Math.floor((Date.now()-bStartTime)/1000);document.getElementById('b-time').textContent=fmt(Math.floor(t/60),t%60);},1000);document.getElementById('b-score').textContent=0;document.getElementById('b-level').textContent=1;document.getElementById('builder-msg').textContent='Stack it!';builderTick();});
document.getElementById('add-block').addEventListener('click',()=>{
  if(!bPlaying){document.getElementById('builder-msg').textContent='Press Start first!';return;}
  // current tower top block left/width, or base at 110/100
  let blocks=towerEl.querySelectorAll('.block');let prevLeft=110,prevWidth=100,prevTop=460;
  if(blocks.length){let last=blocks[blocks.length-1];prevLeft=parseFloat(last.style.left);prevWidth=parseFloat(last.style.width);prevTop=parseFloat(last.style.top);}
  let overlapLeft=Math.max(bLeft,prevLeft),overlapRight=Math.min(bLeft+bWidth,prevLeft+prevWidth),overlap=overlapRight-overlapLeft;
  if(overlap<=0){bPlaying=false;clearInterval(bTimer);document.getElementById('builder-msg').textContent='Missed! Tower fell. Score '+bScore+'. Press Start to try again.';return;}
  let nb=document.createElement('div');nb.className='block';nb.style.left=overlapLeft+'px';nb.style.width=overlap+'px';nb.style.top=(prevTop-20)+'px';nb.style.background=document.getElementById('block-color').value;towerEl.appendChild(nb);
  bWidth=overlap;bLeft=overlapLeft;bScore++;document.getElementById('b-score').textContent=bScore;
  if(bScore%10===0){bLevel++;document.getElementById('b-level').textContent=bLevel;}
  if(bScore>bHigh){bHigh=bScore;localStorage.setItem('builderHigh',bHigh);document.getElementById('b-high').textContent=bHigh;}
});
