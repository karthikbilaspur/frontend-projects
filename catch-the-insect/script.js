// Catch The Insect - fixed, complete game logic
const INSECTS = [
  { id:'butterfly', emoji:'🦋', name:'Butterfly', desc:'Slow • Big', size:64, speed:900 },
  { id:'ladybug', emoji:'🐞', name:'Ladybug', desc:'Medium • Big', size:58, speed:750 },
  { id:'bee', emoji:'🐝', name:'Bee', desc:'Fast • Medium', size:50, speed:600 },
  { id:'ant', emoji:'🐜', name:'Ant', desc:'Fast • Small', size:44, speed:520 },
  { id:'beetle', emoji:'🪲', name:'Beetle', desc:'Medium • Small', size:46, speed:650 },
  { id:'fly', emoji:'🪰', name:'Fly', desc:'Very Fast • Tiny', size:38, speed:400 },
  { id:'spider', emoji:'🕷️', name:'Spider', desc:'Fast • Medium', size:52, speed:550 },
  { id:'caterpillar', emoji:'🐛', name:'Caterpillar', desc:'Slow • Tiny', size:42, speed:950 },
];
const DIFFICULTY = {
  easy:   { sizeMul: 1.25, speedMul: 1.4, moveInterval: 950 },
  medium: { sizeMul: 1.0,  speedMul: 1.0, moveInterval: 750 },
  hard:   { sizeMul: 0.8,  speedMul: 0.7, moveInterval: 550 },
};

let selected = INSECTS[0];
let score=0, caught=0, missed=0, combo=0, bestCombo=0, lastCatchTime=0;
let timeLeft=60, totalTime=60, timerId=null, moveId=null;
let paused=false, playing=false, soundOn=true;

const $ = id => document.getElementById(id);
const gameArea=$('game-area'), insectEl=$('insect'), floatEl=$('float-score');

// --- Sound (Web Audio, no files needed) ---
let audioCtx=null;
function beep(freq=600, dur=0.08, type='sine'){
  if(!soundOn) return;
  try{
    audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)();
    const o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type=type; o.frequency.value=freq; g.gain.value=0.15;
    o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime+dur);
  }catch(e){}
}
function catchSound(){ beep(700,.09,'sine'); setTimeout(()=>beep(1000,.1,'sine'),60); }
function missSound(){ beep(180,.12,'sawtooth'); }
function endSound(){ [523,659,784].forEach((f,i)=>setTimeout(()=>beep(f,.18,'sine'), i*140)); }

// --- Insect picker ---
function renderPicker(){
  $('insect-grid').innerHTML='';
  INSECTS.forEach(ins=>{
    const card=document.createElement('div');
    card.className='insect-card'+(ins.id===selected.id?' selected':'');
    card.tabIndex=0;
    card.innerHTML=`<span class="emoji">${ins.emoji}</span><strong>${ins.name}</strong><small>${ins.desc}</small>`;
    const pick=()=>{ selected=ins; renderPicker(); beep(500,.07); };
    card.addEventListener('click',pick);
    card.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();pick();} });
    $('insect-grid').appendChild(card);
  });
  $('best-start').textContent = localStorage.getItem('cti_best')||0;
  $('best-combo-start').textContent = localStorage.getItem('cti_bestCombo')||0;
}

// --- Game flow ---
function showScreen(name){
  ['start-screen','game-screen','gameover-screen'].forEach(id=>{ $(id).hidden = id!==name+'-screen'; });
  if(name!=='game') $('pause-overlay').hidden=true;
}
function randomPos(size){
  const maxX = gameArea.clientWidth - size - 10;
  const maxY = gameArea.clientHeight - size - 10;
  return { x: Math.max(4, Math.floor(Math.random()*Math.max(1,maxX))), y: Math.max(4, Math.floor(Math.random()*Math.max(1,maxY))) };
}
function placeInsect(){
  const diff = DIFFICULTY[$('difficulty').value];
  const size = Math.round(selected.size * diff.sizeMul);
  insectEl.textContent = selected.emoji;
  insectEl.style.fontSize = size+'px';
  insectEl.style.width = size+'px'; insectEl.style.height = size+'px';
  const p = randomPos(size);
  insectEl.style.left = p.x+'px'; insectEl.style.top = p.y+'px';
  insectEl.hidden=false;
}
function startGame(){
  const diff = DIFFICULTY[$('difficulty').value];
  soundOn = $('sound-toggle').value==='on';
  totalTime = parseInt($('game-time').value,10); timeLeft=totalTime;
  score=0; caught=0; missed=0; combo=0; bestCombo=0; lastCatchTime=0; paused=false; playing=true;
  updateHUD(); showScreen('game');
  $('message').textContent = `Catch the ${selected.name}!`;
  placeInsect();
  clearInterval(timerId); clearInterval(moveId);
  timerId=setInterval(tick,1000);
  moveId=setInterval(()=>{ if(!paused) placeInsect(); }, diff.moveInterval);
  beep(600,.12,'sine');
}
function tick(){
  if(paused) return;
  timeLeft--;
  updateHUD();
  if(timeLeft<=0) endGame();
}
function updateHUD(){
  $('time-left').textContent=timeLeft; $('score').textContent=score;
  $('combo').textContent='x'+combo; $('caught').textContent=caught; $('missed').textContent=missed;
  $('time-bar').style.width = Math.max(0,(timeLeft/totalTime)*100)+'%';
  $('time-bar').style.background = timeLeft<=10 ? '#e53935' : 'linear-gradient(90deg,#43a047,#fdd835)';
}
function showFloat(text,x,y){
  floatEl.textContent=text; floatEl.style.left=x+'px'; floatEl.style.top=y+'px';
  floatEl.style.opacity='1'; floatEl.style.transform='translateY(-30px)';
  setTimeout(()=>{ floatEl.style.opacity='0'; floatEl.style.transform='translateY(0)'; },600);
}
function catchInsect(e){
  if(!playing||paused) return;
  e.stopPropagation();
  const now=Date.now();
  // Combo: catch within 1.5s of previous catch
  combo = (now-lastCatchTime < 1500) ? combo+1 : 1;
  lastCatchTime=now; bestCombo=Math.max(bestCombo,combo);
  const bonus = combo>=3 ? combo-2 : 0; // x3=+1, x4=+2...
  const gained = 1+bonus;
  score+=gained; caught++;
  insectEl.classList.remove('caught'); void insectEl.offsetWidth; insectEl.classList.add('caught');
  const rect=gameArea.getBoundingClientRect();
  const x=(e.clientX||rect.left+80)-rect.left, y=(e.clientY||rect.top+80)-rect.top;
  showFloat(bonus?`+${gained} 🔥`:`+${gained}`, x, y);
  $('message').textContent = combo>=3 ? `🔥 Combo x${combo}! +${gained} points!` : `Nice! +${gained}`;
  catchSound(); updateHUD();
  setTimeout(()=>{ if(playing&&!paused) placeInsect(); },120);
}
function missClick(){
  if(!playing||paused) return;
  missed++; combo=0; updateHUD();
  $('message').textContent='Missed! Aim for the insect.';
  missSound();
}
function pauseGame(){
  if(!playing) return; paused=true; $('pause-overlay').hidden=false; $('pause-btn').textContent='▶ Resume';
}
function resumeGame(){
  paused=false; $('pause-overlay').hidden=true; $('pause-btn').textContent='⏸ Pause';
}
function quitGame(){
  playing=false; paused=false; clearInterval(timerId); clearInterval(moveId);
  insectEl.hidden=true; $('pause-overlay').hidden=true; $('pause-btn').textContent='⏸ Pause';
  renderPicker(); showScreen('start');
}
function endGame(){
  playing=false; clearInterval(timerId); clearInterval(moveId);
  insectEl.hidden=true; endSound();
  const total=caught+missed, acc = total? Math.round((caught/total)*100):0;
  $('final-score').textContent=score; $('final-caught').textContent=caught;
  $('final-missed').textContent=missed; $('final-accuracy').textContent=acc+'%';
  $('final-best-combo').textContent='x'+bestCombo;
  const prevBest=parseInt(localStorage.getItem('cti_best')||'0',10);
  const isNew = score>prevBest;
  $('new-best').hidden=!isNew;
  if(isNew) localStorage.setItem('cti_best',String(score));
  if(bestCombo>parseInt(localStorage.getItem('cti_bestCombo')||'0',10)) localStorage.setItem('cti_bestCombo',String(bestCombo));
  $('rank-text').textContent = score>=30 ? '🏆 Insect Master!' : score>=20 ? '🥇 Amazing Hunter!' : score>=10 ? '🥈 Great Catching!' : score>=5 ? '🥉 Good Start!' : '🐣 Keep Practicing!';
  showScreen('gameover');
}

// --- Events ---
$('start-btn').addEventListener('click',startGame);
$('play-again-btn').addEventListener('click',startGame);
$('change-insect-btn').addEventListener('click',quitGame);
$('pause-btn').addEventListener('click',()=> paused?resumeGame():pauseGame());
$('resume-btn').addEventListener('click',resumeGame);
$('quit-btn').addEventListener('click',quitGame);
$('quit-pause-btn').addEventListener('click',quitGame);
$('sound-toggle').addEventListener('change',e=>{ soundOn=e.target.value==='on'; });
insectEl.addEventListener('click',catchInsect);
insectEl.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();catchInsect(e);} });
gameArea.addEventListener('click',e=>{ if(e.target!==insectEl) missClick(); });
document.addEventListener('keydown',e=>{
  if(e.key==='p'||e.key==='P'){ if(playing) paused?resumeGame():pauseGame(); }
  if(e.key==='Escape' && playing) pauseGame();
});
window.addEventListener('resize',()=>{ if(playing) placeInsect(); });
renderPicker();
