
// Tabs
document.querySelectorAll('.tab-btn').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); document.getElementById('tab-'+b.dataset.tab).classList.add('active');
}));
let languageSelect=document.getElementById('language-select');
function lang(){return languageSelect.value}
const translations={en:{title:'Timer Dashboard',addTimer:'Add Timer'},fr:{title:'Tableau de bord de minuterie',addTimer:'Ajouter une minuterie'},es:{title:'Panel de temporizador',addTimer:'Añadir temporizador'}};
languageSelect.addEventListener('change',()=>{document.getElementById('title').innerText=translations[lang()].title;document.getElementById('add-timer-button').innerText=translations[lang()].addTimer;updateDisplaySingle(duration);});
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
function getAlertText(){return lang()==='fr'?'Compte à rebours terminé!':lang()==='es'?'Cuenta atrás terminada!':'Countdown finished!';}
let timerContainer=document.getElementById('timer-container'),addTimerButton=document.getElementById('add-timer-button'),timers=[];
addTimerButton.addEventListener('click',addTimer);
function addTimer(){let id=timers.length;let div=document.createElement('div');div.className='timer-card';div.innerHTML='<input type="text" placeholder="Timer Label"><input type="number" placeholder="Duration in seconds"><p>00:00</p><div class="row"><button class="btn primary">Start</button><button class="btn" disabled>Stop</button><button class="btn ghost" disabled>Reset</button></div>';timerContainer.appendChild(div);let t={id,duration:0,intervalId:null,display:div.querySelector('p'),durationInput:div.querySelectorAll('input')[1],startButton:div.querySelectorAll('button')[0],stopButton:div.querySelectorAll('button')[1],resetButton:div.querySelectorAll('button')[2]};t.startButton.addEventListener('click',()=>startTimer(id));t.stopButton.addEventListener('click',()=>stopTimer(id));t.resetButton.addEventListener('click',()=>resetTimer(id));timers.push(t);}
function startTimer(id){let t=timers.find(x=>x.id===id);if(t.intervalId)return;const v=parseInt(t.durationInput.value);if(!isNaN(v)&&v>0)t.duration=v;if(isNaN(t.duration)||t.duration<=0){alert('Please enter a valid duration');return;}t.intervalId=setInterval(()=>{t.duration--;updateDisplay(t);if(t.duration<=0){clearInterval(t.intervalId);t.intervalId=null;alert('Countdown finished!');resetTimer(id);}},1000);t.startButton.disabled=true;t.stopButton.disabled=false;t.resetButton.disabled=false;}
function stopTimer(id){let t=timers.find(x=>x.id===id);clearInterval(t.intervalId);t.intervalId=null;t.startButton.disabled=false;t.stopButton.disabled=true;}
function resetTimer(id){let t=timers.find(x=>x.id===id);clearInterval(t.intervalId);t.intervalId=null;t.duration=0;updateDisplay(t);t.startButton.disabled=false;t.stopButton.disabled=true;t.resetButton.disabled=true;t.durationInput.value='';}
function updateDisplay(t){let m=Math.floor(t.duration/60),s=t.duration%60;t.display.innerText=fmt(m,s);}
const canvas=document.getElementById('tetris'),ctx=canvas.getContext('2d');
let grid=[],currentPiece=null,score=0,highScore=Number(localStorage.getItem('tetrisHigh')||0),startTime=Date.now(),gameOver=false,paused=false,dropTimer=null,timeTimer=null;
const pieceShapes=[[[1,1],[1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[1,1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]],[[1,1,1],[0,1,0]]];
const pieceColors=['#FF69B4','#33CC33','#6666FF','#CC33CC','#FFD93D','#FF9966','#66CCCC'];
function initGame(){grid=Array.from({length:20},()=>Array(10).fill(0));score=0;gameOver=false;paused=false;startTime=Date.now();document.getElementById('game-over-container').classList.remove('show');spawnPiece();drawGameBoard();updateScoreDisplay();updateHighScoreDisplay();clearInterval(dropTimer);clearInterval(timeTimer);dropTimer=setInterval(()=>{if(!paused&&!gameOver)movePiece(0,1);},700);timeTimer=setInterval(updateTimeTakenDisplay,1000);}
function spawnPiece(){const shape=pieceShapes[Math.floor(Math.random()*pieceShapes.length)];const color=pieceColors[Math.floor(Math.random()*pieceColors.length)];currentPiece={shape:shape.map(r=>[...r]),color,x:3,y:0};if(!canMove(currentPiece.x,currentPiece.y)){gameOver=true;clearInterval(dropTimer);document.getElementById('final-score').textContent=score;document.getElementById('game-over-container').classList.add('show');}}
function drawGameBoard(){ctx.clearRect(0,0,canvas.width,canvas.height);for(let i=0;i<20;i++)for(let j=0;j<10;j++){if(grid[i][j]){ctx.fillStyle=grid[i][j];ctx.fillRect(j*24,i*20,24,20);}}if(currentPiece)currentPiece.shape.forEach((row,i)=>row.forEach((v,j)=>{if(v){ctx.fillStyle=currentPiece.color;ctx.fillRect((currentPiece.x+j)*24,(currentPiece.y+i)*20,24,20);}}));}
function updateScoreDisplay(){document.getElementById('current-score').textContent=score;}
function updateHighScoreDisplay(){document.getElementById('high-score').textContent=highScore;}
function updateTimeTakenDisplay(){let t=Math.floor((Date.now()-startTime)/1000);document.getElementById('time-taken').textContent=fmt(Math.floor(t/60),t%60);}
function canMove(x,y,shape){shape=shape||currentPiece.shape;for(let i=0;i<shape.length;i++)for(let j=0;j<shape[i].length;j++)if(shape[i][j]){let gx=x+j,gy=y+i;if(gx<0||gx>=10||gy>=20)return false;if(gy>=0&&grid[gy][gx])return false;}return true;}
function movePiece(dx,dy){if(!currentPiece||gameOver||paused)return;if(canMove(currentPiece.x+dx,currentPiece.y+dy)){currentPiece.x+=dx;currentPiece.y+=dy;drawGameBoard();}else if(dy===1){placePiece();checkForLineClears();spawnPiece();drawGameBoard();}}
function placePiece(){currentPiece.shape.forEach((row,i)=>row.forEach((v,j)=>{if(v){let gy=currentPiece.y+i,gx=currentPiece.x+j;if(gy>=0)grid[gy][gx]=currentPiece.color;}}));}
function checkForLineClears(){for(let i=0;i<20;i++){if(grid[i].every(c=>c)){grid.splice(i,1);grid.unshift(Array(10).fill(0));score+=100;if(score>highScore){highScore=score;localStorage.setItem('tetrisHigh',highScore);updateHighScoreDisplay();}updateScoreDisplay();}}}
function rotatePiece(){if(!currentPiece||gameOver)return;let rot=currentPiece.shape[0].map((_,i)=>currentPiece.shape.map(r=>r[i]).reverse());if(canMove(currentPiece.x,currentPiece.y,rot))currentPiece.shape=rot;drawGameBoard();}
function togglePause(){paused=!paused;document.getElementById('tetris-pause').textContent=paused?'Resume':'Pause';}
document.addEventListener('keydown',e=>{if(document.getElementById('tab-tetris').classList.contains('active')){if(e.key==='ArrowLeft')movePiece(-1,0);if(e.key==='ArrowRight')movePiece(1,0);if(e.key==='ArrowDown')movePiece(0,1);if(e.key==='ArrowUp'||e.key===' '){e.preventDefault();rotatePiece();}if(e.key==='p'||e.key==='P')togglePause();}});
document.getElementById('left-button').addEventListener('click',()=>movePiece(-1,0));document.getElementById('right-button').addEventListener('click',()=>movePiece(1,0));document.getElementById('down-button').addEventListener('click',()=>movePiece(0,1));document.getElementById('rotate-button').addEventListener('click',rotatePiece);
document.getElementById('restart-button').addEventListener('click',initGame);document.getElementById('tetris-start').addEventListener('click',initGame);document.getElementById('tetris-pause').addEventListener('click',togglePause);
updateHighScoreDisplay();initGame();
