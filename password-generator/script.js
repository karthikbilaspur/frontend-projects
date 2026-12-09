const form=document.getElementById('password-form');
const lenRange=document.getElementById('password-length'), lenNum=document.getElementById('password-length-num'), lenVal=document.getElementById('length-val');
const up=document.getElementById('uppercase'), low=document.getElementById('lowercase'), num=document.getElementById('numbers'), spec=document.getElementById('special');
const specialInput=document.getElementById('special-characters'), excl=document.getElementById('exclude-similar'), noRepeat=document.getElementById('no-repeat');
const countInput=document.getElementById('password-count'), output=document.getElementById('password-output'), multi=document.getElementById('multiple-output'), historyEl=document.getElementById('password-history');
const strengthBar=document.getElementById('password-strength'), strengthText=document.getElementById('password-strength-text'), entropyEl=document.getElementById('password-entropy'), crackEl=document.getElementById('crack-time');
let history=[], shown=false;
function syncLen(v){ lenRange.value=v; lenNum.value=v; lenVal.textContent=v; }
lenRange.addEventListener('input',()=>syncLen(lenRange.value));
lenNum.addEventListener('input',()=>syncLen(lenNum.value));
function randInt(n){ const a=new Uint32Array(1); let x; do{ crypto.getRandomValues(a); x=a[0]; }while(x>=Math.floor(4294967296/n)*n); return x%n; }
function randChar(s){ return s[randInt(s.length)]; }
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=randInt(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function pools(){
  let p={};
  const sim=/[Il1O0o]/g;
  const clean=s=>excl.checked?s.replace(sim,''):s;
  if(up.checked) p.upper=clean('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  if(low.checked) p.lower=clean('abcdefghijklmnopqrstuvwxyz');
  if(num.checked) p.num=clean('0123456789');
  if(spec.checked) p.spec=specialInput.value||'!@#$%^&*';
  return p;
}
function makeOne(length){
  const p=pools(), keys=Object.keys(p);
  if(!keys.length) throw new Error('Select at least one character type.');
  if(noRepeat.checked && length>new Set(Object.values(p).join('')).size) throw new Error('Length too long for no-repeat with this pool.');
  let chars=[];
  keys.forEach(k=>chars.push(randChar(p[k])));
  const all=Object.values(p).join('');
  while(chars.length<length){
    const c=randChar(all);
    if(noRepeat.checked && chars.includes(c)) continue;
    chars.push(c);
  }
  return shuffle(chars).join('');
}
function entropyFor(pw, poolSize){ return Math.round(pw.length*Math.log2(poolSize)*100)/100; }
function updateStats(pw){
  const p=pools(), poolSize=new Set(Object.values(p).join('')).size||1;
  const ent=entropyFor(pw, poolSize); entropyEl.textContent=ent+' bits';
  strengthBar.value=Math.min(100, ent);
  let label=ent<40?'Weak':ent<60?'Medium':ent<80?'Strong':'Very strong';
  strengthText.textContent=label; strengthText.style.color=ent<40?'red':ent<60?'orange':ent<80?'green':'#0a7';
  const guesses=Math.pow(2, ent-1), perSec=1e10;
  const secs=guesses/perSec;
  crackEl.textContent='Estimated crack time at 10B guesses/sec: '+(secs<60?Math.round(secs)+'s':secs<3600?Math.round(secs/60)+' min':secs<86400?Math.round(secs/3600)+' hours':secs<31536000?Math.round(secs/86400)+' days':Math.round(secs/31536000)+' years');
}
function mask(pw){ return shown?pw:'•'.repeat(pw.length); }
function renderList(list){
  multi.innerHTML=list.map((pw,i)=>`<li><code>${mask(pw)}</code><button type="button" data-copy="${i}">Copy</button></li>`).join('');
  if(list[0]){ output.textContent=mask(list[0]); updateStats(list[0]); }
}
function validate(){
  const len=parseInt(lenNum.value), cnt=parseInt(countInput.value); let ok=true;
  document.getElementById('password-length-error').textContent=(isNaN(len)||len<8||len>64)?'Length must be 8-64':''; if(isNaN(len)||len<8||len>64) ok=false;
  document.getElementById('password-count-error').textContent=(isNaN(cnt)||cnt<1||cnt>20)?'Count must be 1-20':''; if(isNaN(cnt)||cnt<1||cnt>20) ok=false;
  return ok;
}
form.addEventListener('submit',e=>{
  e.preventDefault(); if(!validate()) return;
  try{
    const list=[]; for(let i=0;i<parseInt(countInput.value);i++) list.push(makeOne(parseInt(lenNum.value)));
    history.push(...list); historyEl.value=history.join('\n'); renderList(list);
  }catch(err){ alert(err.message); }
});
multi.addEventListener('click',async e=>{
  const b=e.target.closest('[data-copy]'); if(!b) return;
  const idx=Number(b.dataset.copy), pw=history[history.length-parseInt(countInput.value)+idx]||'';
  const current=document.querySelectorAll('#multiple-output li code')[idx]?.textContent;
  // copy actual password: regenerate from rendered list order via history tail
  const list=history.slice(-parseInt(countInput.value));
  try{ await navigator.clipboard.writeText(list[idx]); b.textContent='Copied!'; setTimeout(()=>b.textContent='Copy',1000);}catch{ alert('Copy failed — select and copy manually'); }
});
document.getElementById('copy-password').addEventListener('click',async()=>{
  const list=history.slice(-parseInt(countInput.value)); if(!list.length) return;
  try{ await navigator.clipboard.writeText(list[0]); alert('Password copied!'); }catch{ alert('Copy failed'); }
});
document.getElementById('toggle-show').addEventListener('click',e=>{
  shown=!shown; e.target.textContent=shown?'Hide':'Show';
  const list=history.slice(-parseInt(countInput.value)); if(list.length) renderList(list);
});
document.getElementById('clear-history').addEventListener('click',()=>{
  history=[]; historyEl.value=''; multi.innerHTML=''; output.textContent=''; entropyEl.textContent='-'; strengthText.textContent=''; strengthBar.value=0; crackEl.textContent='';
});
