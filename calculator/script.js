const exprEl=document.getElementById('expression'), resultEl=document.getElementById('result'), previewEl=document.getElementById('historyPreview'), historyList=document.getElementById('historyList'), degRadEl=document.getElementById('degRad'), modeLabel=document.getElementById('modeLabel');
let isDeg=true, ans=0, memory=0, history=JSON.parse(localStorage.getItem('adv_calc_history')||'[]');
function format(n){ if(!isFinite(n)) return 'Error'; if(Math.abs(n)<1e-12) n=0; return parseFloat(n.toPrecision(12)).toString(); }
function factorial(n){ if(n<0||!Number.isInteger(n)) throw Error('Invalid factorial'); let r=1; for(let i=2;i<=n;i++) r*=i; return r; }
function evaluate(raw){
  let s=raw.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'Math.PI').replace(/Ans/g,`(${ans})`).replace(/e(?![a-zA-Z0-9_])/g,'Math.E');
  s=s.replace(/(\d+)!/g,'factorial($1)');
  s=s.replace(/sqrt\(/g,'Math.sqrt(').replace(/log\(/g,'Math.log10(').replace(/ln\(/g,'Math.log(');
  s=s.replace(/sin\(/g,`Math.sin(${isDeg?'Math.PI/180*':''}`).replace(/cos\(/g,`Math.cos(${isDeg?'Math.PI/180*':''}`).replace(/tan\(/g,`Math.tan(${isDeg?'Math.PI/180*':''}`);
  s=s.replace(/\^/g,'**');
  // handle 1/ -> reciprocal helper: 1/5 becomes (1/5) already valid, keep
  return Function('Math','factorial',`return (${s})`)(Math,factorial);
}
function live(){ try{ const v=exprEl.value.trim(); if(!v){resultEl.textContent='0';return;} const r=evaluate(v); resultEl.textContent=format(r);}catch{ resultEl.textContent='—'; } }
function doEquals(){ try{ const r=evaluate(exprEl.value); const f=format(r); previewEl.textContent=exprEl.value+' ='; ans=r; addHistory(exprEl.value,f); exprEl.value=f; resultEl.textContent=f; }catch{ resultEl.textContent='Error'; } }
function addHistory(exp,res){ history.unshift({exp,res,time:new Date().toLocaleTimeString()}); history=history.slice(0,50); localStorage.setItem('adv_calc_history',JSON.stringify(history)); renderHistory(); }
function renderHistory(){ if(!history.length){historyList.innerHTML='<p class="empty">No calculations yet. Try 12 × 8 + sin(30)</p>';return;} historyList.innerHTML=history.map((h,i)=>`<div class="history-item" data-i="${i}"><small>${h.time}</small><span>${h.exp}</span><b>= ${h.res}</b></div>`).join(''); document.querySelectorAll('.history-item').forEach(el=>el.onclick=()=>{exprEl.value=history[+el.dataset.i].exp; live();}); }
function insertAtCursor(text){ const s=exprEl.selectionStart||exprEl.value.length, e=exprEl.selectionEnd||s; exprEl.value=exprEl.value.slice(0,s)+text+exprEl.value.slice(e); exprEl.focus(); exprEl.setSelectionRange(s+text.length,s+text.length); live(); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-insert]'); if(b){ insertAtCursor(b.dataset.insert); return; } const a=e.target.closest('[data-action]'); if(!a) return; const act=a.dataset.action; if(act==='clear'){exprEl.value='';previewEl.textContent='';resultEl.textContent='0';} if(act==='back'){exprEl.value=exprEl.value.slice(0,-1);live();} if(act==='equals') doEquals(); if(act==='sign'){ if(exprEl.value.startsWith('-')) exprEl.value=exprEl.value.slice(1); else exprEl.value='-'+exprEl.value; live(); } if(act==='toggleDeg'){isDeg=!isDeg;degRadEl.textContent=isDeg?'DEG':'RAD';live();} if(act==='ans') insertAtCursor('Ans'); if(act==='memoryAdd'){memory+=parseFloat(resultEl.textContent)||0;document.getElementById('memoryBadge').textContent=`Memory: ${format(memory)}`;} if(act==='memoryRecall') insertAtCursor(String(memory)); if(act==='memoryClear'){memory=0;document.getElementById('memoryBadge').textContent='Memory: 0';} });
exprEl.addEventListener('input',live); exprEl.addEventListener('keydown',e=>{ if(e.key==='Enter'){e.preventDefault();doEquals();} if(e.key==='Escape') exprEl.value=''; });
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{ document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active')); t.classList.add('active'); const m=t.dataset.mode; modeLabel.textContent=m[0].toUpperCase()+m.slice(1)+' Mode'; document.getElementById('standardKeys').classList.toggle('hidden',m!=='standard'); document.getElementById('scientificKeys').classList.toggle('hidden',m!=='scientific'); document.getElementById('converterPanel').classList.toggle('hidden',m!=='converter'); });
document.getElementById('themeBtn').onclick=()=>{ document.body.classList.toggle('dark'); document.getElementById('themeBtn').textContent=document.body.classList.contains('dark')?'☀️':'🌙'; };
document.getElementById('copyBtn').onclick=()=>{ navigator.clipboard.writeText(resultEl.textContent); alert('Copied: '+resultEl.textContent); };
document.getElementById('clearHistory').onclick=()=>{history=[];localStorage.removeItem('adv_calc_history');renderHistory();};
// Converter
const units={length:{m:1,km:1000,cm:0.01,mm:0.001,mile:1609.34,ft:0.3048,in:0.0254},weight:{kg:1,g:0.001,lb:0.453592,oz:0.0283495},temp:{C:1,F:1,K:1},currency:{USD:1,INR:83.2,EUR:0.92,GBP:0.79,JPY:149.5}};
const convType=document.getElementById('convType'), convFrom=document.getElementById('convFrom'), convTo=document.getElementById('convTo'), convInput=document.getElementById('convInput'), convOutput=document.getElementById('convOutput');
function fillConv(){ const keys=Object.keys(units[convType.value]); convFrom.innerHTML=keys.map(k=>`<option>${k}</option>`).join(''); convTo.innerHTML=keys.map((k,i)=>`<option ${i===1?'selected':''}>${k}</option>`).join(''); convert(); }
function convert(){ const v=parseFloat(convInput.value||0), t=convType.value, f=convFrom.value, to=convTo.value; let out=0; if(t==='temp'){ let c=v; if(f==='F') c=(v-32)*5/9; if(f==='K') c=v-273.15; if(to==='F') out=c*9/5+32; else if(to==='K') out=c+273.15; else out=c; } else if(t==='currency'){ out=v/units.currency[f]*units.currency[to]; } else { out=v*units[t][f]/units[t][to]; } convOutput.value=format(out); }
[convType,convFrom,convTo,convInput].forEach(el=>el.addEventListener('change',()=>{ if(el===convType) fillConv(); else convert(); })); convInput.addEventListener('input',convert);
fillConv(); renderHistory(); exprEl.focus();
