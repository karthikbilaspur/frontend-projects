
// Tabs + theme
document.querySelectorAll('.tab-btn').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(x=>x.classList.remove('active'));
  b.classList.add('active'); document.getElementById('tab-'+b.dataset.tab).classList.add('active');
}));
document.getElementById('theme-btn').addEventListener('click',e=>{document.body.classList.toggle('dark');e.target.textContent=document.body.classList.contains('dark')?'Light Mode':'Dark Mode';});
function fmt(m,s){return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')}
// ===== WORD RUSH (Game 1, fixed) =====
const wordEl=document.getElementById('word'),textEl=document.getElementById('text'),scoreEl=document.getElementById('score'),accEl=document.getElementById('accuracy'),wpmEl=document.getElementById('wpm'),errEl=document.getElementById('errors'),timeEl=document.getElementById('time'),endEl=document.getElementById('end-game-container'),hsEl=document.getElementById('high-score');
const diffSel=document.getElementById('difficulty'),modeSel=document.getElementById('game-mode'),langSel=document.getElementById('language');
let randomWord='',score=0,errors=0,totalTyped=0,timeLeft=60,wordTimer=null,startedAt=0,gameRunning=false,lastLetter='';
let highScore=Number(localStorage.getItem('highScore')||0); hsEl.textContent=highScore;
const words={
 english:{easy:['ball','pies','juice','bad','north','sigh','drag','love','cat','sun'],medium:['sigh','tense','airplane','ball','pies','juice','warlike','bad','north','dependent','steer','silver','loving'],hard:['highfalutin','superficial','quince','feeble','admit','dependent','warlike','airplane']},
 spanish:{easy:['hola','gracias','casa','sol','mar','luz','pan','flor'],medium:['hola','adios','gracias','por favor','lo siento','me gusta','buenos dias'],hard:['gracias','por favor','lo siento','como estas','estoy bien','cuanto cuesta']},
 french:{easy:['bonjour','merci','soleil','mer','pain','fleur'],medium:['bonjour','au revoir','merci','excusez-moi','je vais bien',"j'aime"],hard:['bonjour','au revoir','merci',"s'il vous plait",'excusez-moi','comment ca va','combien ca coute']}
};
function pickWord(){
  let list=words[langSel.value][diffSel.value];
  if(modeSel.value==='word-chain' && lastLetter){
    let filtered=list.filter(w=>w[0].toLowerCase()===lastLetter);
    if(filtered.length) list=filtered;
  }
  randomWord=list[Math.floor(Math.random()*list.length)];
  wordEl.textContent=randomWord; textEl.value=''; textEl.className='';
}
function updateWordStats(){
  let acc=totalTyped?Math.round(score/(score+errors)*100):0;
  let mins=(Date.now()-startedAt)/60000; let wpm=mins>0?Math.round(score/Math.max(mins,0.05)):0;
  accEl.textContent=acc+'%'; wpmEl.textContent=wpm; scoreEl.textContent=score; errEl.textContent=errors;
}
function startWords(){
  score=0;errors=0;totalTyped=0;timeLeft=(modeSel.value==='speed-challenge'?60:60);gameRunning=true;startedAt=Date.now();lastLetter='';
  clearInterval(wordTimer); endEl.classList.remove('show'); endEl.innerHTML='';
  timeEl.textContent=timeLeft+'s'; updateWordStats(); pickWord(); textEl.focus();
  if(modeSel.value==='speed-challenge'){ /* no countdown, time is measured */ }
  wordTimer=setInterval(()=>{
    if(modeSel.value==='speed-challenge')return;
    timeLeft--; timeEl.textContent=timeLeft+'s'; updateWordStats();
    if(timeLeft<=0){clearInterval(wordTimer);gameRunning=false;endWords();}
  },1000);
}
function endWords(){
  let acc=totalTyped?Math.round(score/(score+errors)*100):0;
  let mins=(Date.now()-startedAt)/60000; let wpm=mins>0?Math.round(score/Math.max(mins,0.05)):0;
  endEl.innerHTML='<h3>Game Over!</h3><p>Final score '+score+'</p><p>Accuracy: '+acc+'%</p><p>WPM: '+wpm+'</p><p>Errors: '+errors+'</p>';
  endEl.classList.add('show');
  if(score>highScore){highScore=score;localStorage.setItem('highScore',highScore);hsEl.textContent=highScore;
    let arr=JSON.parse(localStorage.getItem('highScores')||'[]');arr.push(highScore);arr.sort((a,b)=>b-a);localStorage.setItem('highScores',JSON.stringify(arr.slice(0,10)));
    if(window.confetti)confetti({particleCount:120,spread:70});
  }
}
document.getElementById('start-button').addEventListener('click',startWords);
document.getElementById('exit-button').addEventListener('click',()=>{clearInterval(wordTimer);gameRunning=false;document.getElementById('tutorial');wordEl.textContent='Press Start';textEl.value='';});
textEl.addEventListener('input',e=>{
  if(!gameRunning){e.target.value='';return;}
  let v=e.target.value.trim();
  // live feedback: prefix correct?
  textEl.className=randomWord.startsWith(v)?'correct':'wrong';
  if(v===randomWord){
    score++; totalTyped++; lastLetter=randomWord[randomWord.length-1].toLowerCase(); updateWordStats();
    if(modeSel.value==='speed-challenge'){clearInterval(wordTimer);gameRunning=false;endWords();return;}
    pickWord();
  }
});
textEl.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ if(textEl.value.trim()!==randomWord && textEl.value.trim().length>=randomWord.length){errors++;totalTyped++;updateWordStats();textEl.value='';} }});
document.getElementById('high-scores-button').addEventListener('click',()=>{
  let box=document.getElementById('high-scores');box.style.display='block';
  let arr=JSON.parse(localStorage.getItem('highScores')||'[]');document.getElementById('high-score-list').innerHTML=arr.map((s,i)=>'<li>'+(i+1)+'. '+s+'</li>').join('')||'<li>No scores yet</li>';
});
document.getElementById('close-high-scores').addEventListener('click',()=>{document.getElementById('high-scores').style.display='none';});
document.getElementById('settings-btn').addEventListener('click',e=>{let s=document.querySelector('#tab-words .row');s.style.display=s.style.display==='none'?'flex':'none';});
// ===== SENTENCE TYPING (Game 2, fixed) =====
const passageEl=document.getElementById('text-to-type'),area=document.getElementById('typing-area'),startBtn=document.getElementById('start-btn'),resetBtn=document.getElementById('reset-btn'),practiceBtn=document.getElementById('practice-btn'),shareBtn=document.getElementById('share-btn'),lang2=document.getElementById('language-select'),diff2=document.getElementById('difficulty-select'),kb=document.getElementById('virtual-keyboard'),timer2El=document.getElementById('timer'),wpm2El=document.getElementById('wpm2'),acc2El=document.getElementById('accuracy2'),hs2El=document.getElementById('high-score2'),prog=document.getElementById('progress-bar');
let textToType='',timer2=60,interval2=null,startTime2=0,practiceMode=false,sentenceRunning=false,high2=Number(localStorage.getItem('highScore2')||0); hs2El.textContent=high2;
const texts={easy:{en:['The quick brown fox jumps over the lazy dog.','Jackdaws love my big sphinx of quartz.','Lorem ipsum dolor sit amet.'],es:['El rapido zorro marron salta sobre el perro perezoso.','Me gusta el sol y el mar.'],fr:['Le renard brun rapide saute par-dessus le chien paresseux.','J aime le soleil et la mer.']},medium:{en:['How vexingly quick witted zebras jump!','Pack my box with five dozen liquor jugs.','The five boxing wizards jump quickly at dawn.'],es:['Como saltan las cebras con rapidez!','Empaca mi caja con cinco docenas de jarras de licor.'],fr:['Comment les zebres sautent avec rapidite!','Les cinq magiciens de la boxe sautent rapidement a l aube.']},hard:{en:['The quick brown fox jumps over the lazy dog. The sun is shining brightly.','Pack my box with five dozen liquor jugs. The cat is sleeping peacefully.'],es:['El rapido zorro marron salta sobre el perro perezoso. El sol brilla intensamente.'],fr:['Le renard brun rapide saute par-dessus le chien paresseux. Le soleil brille intensement.']}};
const kbLayout=[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l'],['z','x','c','v','b','n','m']];
function renderPassage(){
  passageEl.innerHTML=''; let typed=area.value;
  for(let i=0;i<textToType.length;i++){let s=document.createElement('span');s.textContent=textToType[i];if(i<typed.length)s.className=typed[i]===textToType[i]?'ok':'bad';else if(i===typed.length)s.className='current';passageEl.appendChild(s);}
}
function startSentence(practice){
  practiceMode=practice; sentenceRunning=true; textToType=texts[diff2.value][lang2.value][Math.floor(Math.random()*texts[diff2.value][lang2.value].length)];
  area.value=''; timer2=60; startTime2=Date.now(); clearInterval(interval2);
  timer2El.textContent='60s'; wpm2El.textContent='0'; acc2El.textContent='0%'; prog.style.width='0%';
  renderPassage(); area.focus(); startBtn.disabled=true; resetBtn.disabled=false; createKb();
  if(!practice) interval2=setInterval(()=>{timer2--;timer2El.textContent=timer2+'s'; if(timer2<=0){clearInterval(interval2);finishSentence();}},1000);
}
function calcSentence(){
  let typed=area.value, correct=0; for(let i=0;i<Math.min(typed.length,textToType.length);i++) if(typed[i]===textToType[i]) correct++;
  let mins=Math.max((Date.now()-startTime2)/60000,0.05); let wpm=Math.round((typed.length/5)/mins); let acc=textToType.length?Math.round(correct/textToType.length*100):0;
  wpm2El.textContent=wpm; acc2El.textContent=acc+'%'; return {wpm,acc};
}
function finishSentence(){
  sentenceRunning=false; let r=calcSentence(); startBtn.disabled=false; resetBtn.disabled=true;
  if(!practiceMode && r.wpm>high2){high2=r.wpm;localStorage.setItem('highScore2',high2);hs2El.textContent=high2; if(window.confetti)confetti({particleCount:100,spread:60});}
}
area.addEventListener('input',()=>{ if(!sentenceRunning)return; renderPassage(); prog.style.width=Math.min(100,area.value.length/textToType.length*100)+'%'; calcSentence(); if(area.value===textToType){clearInterval(interval2);finishSentence();} });
function createKb(){ kb.innerHTML=''; kbLayout.forEach(row=>{row.forEach(k=>{let d=document.createElement('div');d.className='key';d.textContent=k;d.addEventListener('click',()=>{area.value+=k;area.dispatchEvent(new Event('input'));area.focus();});kb.appendChild(d);});}); }
document.addEventListener('keydown',e=>{ let k=document.querySelector('.key.active'); if(k)k.classList.remove('active'); let el2=[...document.querySelectorAll('.key')].find(x=>x.textContent===e.key.toLowerCase()); if(el2)el2.classList.add('active'); });
startBtn.addEventListener('click',()=>startSentence(false));
practiceBtn.addEventListener('click',()=>startSentence(true));
resetBtn.addEventListener('click',()=>{clearInterval(interval2);sentenceRunning=false;startBtn.disabled=false;resetBtn.disabled=true;timer2El.textContent='60s';wpm2El.textContent='0';acc2El.textContent='0%';passageEl.textContent='';area.value='';prog.style.width='0%';});
shareBtn.addEventListener('click',()=>{let t='I achieved '+wpm2El.textContent+' WPM with '+acc2El.textContent+' accuracy in Typing Studio!'; if(navigator.share)navigator.share({title:'Typing Studio',text:t,url:location.href}); else alert(t);});
// ===== TIMER STUDIO =====
let duration=0,tInterval=null,lapCount=0;
let tDisp=document.getElementById('timer-display'),tStart=document.getElementById('timer-start'),tStop=document.getElementById('timer-stop'),tReset=document.getElementById('timer-reset'),tInput=document.getElementById('duration-input'),lapBtn=document.getElementById('lap-button'),lapList=document.getElementById('lap-list');
tStart.addEventListener('click',()=>{if(tInterval)return;let v=parseInt(tInput.value);if(!isNaN(v)&&v>0)duration=v;if(isNaN(duration)||duration<=0){alert('Please enter a valid duration');return;}tInterval=setInterval(()=>{duration--;tDisp.textContent=fmt(Math.floor(duration/60),duration%60);if(duration<=0){clearInterval(tInterval);tInterval=null;alert('Countdown finished!');resetTimer();}},1000);tStart.disabled=true;tStop.disabled=false;tReset.disabled=false;});
tStop.addEventListener('click',()=>{clearInterval(tInterval);tInterval=null;tStart.disabled=false;tStop.disabled=true;});
function resetTimer(){clearInterval(tInterval);tInterval=null;duration=0;tDisp.textContent='00:00';tStart.disabled=false;tStop.disabled=true;tReset.disabled=true;tInput.value='';lapList.innerHTML='';lapCount=0;}
tReset.addEventListener('click',resetTimer);
lapBtn.addEventListener('click',()=>{if(duration<=0&&!tInterval)return;lapCount++;let li=document.createElement('li');li.textContent='Lap '+lapCount+': '+fmt(Math.floor(duration/60),duration%60);lapList.appendChild(li);});
let dashTimers=[],dashBox=document.getElementById('timer-container');
document.getElementById('add-timer-button').addEventListener('click',()=>{
  let id=dashTimers.length;let div=document.createElement('div');div.className='timer-card';div.innerHTML='<input type="text" placeholder="Timer Label"><input type="number" placeholder="Duration in seconds"><p>00:00</p><div class="row"><button class="btn primary">Start</button><button class="btn" disabled>Stop</button><button class="btn ghost" disabled>Reset</button></div>';dashBox.appendChild(div);
  let t={id,duration:0,iv:null,display:div.querySelector('p'),input:div.querySelectorAll('input')[1],s:div.querySelectorAll('button')[0],p:div.querySelectorAll('button')[1],r:div.querySelectorAll('button')[2]};
  t.s.addEventListener('click',()=>{if(t.iv)return;let v=parseInt(t.input.value);if(!isNaN(v)&&v>0)t.duration=v;if(isNaN(t.duration)||t.duration<=0){alert('Please enter a valid duration');return;}t.iv=setInterval(()=>{t.duration--;t.display.textContent=fmt(Math.floor(t.duration/60),t.duration%60);if(t.duration<=0){clearInterval(t.iv);t.iv=null;alert('Countdown finished!');}},1000);t.s.disabled=true;t.p.disabled=false;t.r.disabled=false;});
  t.p.addEventListener('click',()=>{clearInterval(t.iv);t.iv=null;t.s.disabled=false;t.p.disabled=true;});
  t.r.addEventListener('click',()=>{clearInterval(t.iv);t.iv=null;t.duration=0;t.display.textContent='00:00';t.s.disabled=false;t.p.disabled=true;t.r.disabled=true;t.input.value='';});
  dashTimers.push(t);
});
