// KarthikCodingSolutions - Checkout Level 3 - DEMO ONLY, no real payment
const $=id=>document.getElementById(id);
const form=$('checkout-form'), steps=[...document.querySelectorAll('.step')];
let current=0, discount=0, codFee=0, promoApplied=false;
const SUBTOTAL=1198;
const fmt=n=>'₹'+n.toLocaleString('en-IN');
function showStep(n){ current=n; steps.forEach((s,i)=>s.classList.toggle('active',i===n)); $('fill').style.width=[33,66,100][n]+'%'; $('progressText').textContent=`Step ${n+1} of 3 — ${['Contact','Address','Payment'][n]}`; setTimeout(()=>$('h'+(n+1))?.focus(),50); saveDraft(); }
function setErr(id,msg){ const e=$(id); if(e) e.textContent=msg||''; const inp=e?.previousElementSibling; if(inp&&inp.tagName==='INPUT'||inp?.tagName==='SELECT') inp.classList.toggle('invalid',!!msg); }
function clearErr(id){ setErr(id,''); }
const validEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function luhn(num){ const d=num.replace(/\D/g,''); let s=0,alt=false; for(let i=d.length-1;i>=0;i--){ let n=+d[i]; if(alt){ n*=2; if(n>9)n-=9; } s+=n; alt=!alt; } return d.length>=13 && s%10===0; }
function brand(num){ const d=num.replace(/\D/g,''); if(/^4/.test(d))return['Visa','💳']; if(/^5[1-5]/.test(d))return['Mastercard','💳']; if(/^3[47]/.test(d))return['Amex','💳']; if(/^6/.test(d))return['RuPay','💳']; return['','💳']; }
function validate1(){ let ok=true; const n=$('name').value.trim(), e=$('email').value.trim(), p=$('phone').value.trim();
  if(n.length<3){setErr('name-error','Enter your full name');ok=false}else clearErr('name-error');
  if(!validEmail(e)){setErr('email-error','Enter a valid email');ok=false}else clearErr('email-error');
  if(p && !/^[+0-9\s-]{7,15}$/.test(p)){setErr('phone-error','Enter a valid phone');ok=false}else clearErr('phone-error');
  return ok; }
function validate2(){ let ok=true; const f=[['address','address-error'],['city','city-error'],['state','state-error'],['zip','zip-error']];
  f.forEach(([id,err])=>{ const v=$(id).value.trim(); if(!v){setErr(err,'This field is required');ok=false}else if(id==='zip'&&!/^\d{5,6}$/.test(v)){setErr(err,'Enter valid ZIP / Pincode (5-6 digits)');ok=false}else clearErr(err); });
  return ok; }
function validate3(){ let ok=true; const pay=document.querySelector('input[name="pay"]:checked').value;
  if(pay==='card'){
    const cn=$('card-number').value.replace(/\s/g,''), exp=$('expiration-date').value, cvv=$('cvv').value, cname=$('card-name').value.trim();
    if(!luhn(cn)){setErr('card-number-error','Invalid card number (Luhn check failed). Try 4242 4242 4242 4242');ok=false}else clearErr('card-number-error');
    if(cname.length<3){setErr('card-name-error','Enter name on card');ok=false}else clearErr('card-name-error');
    if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp)){setErr('expiration-date-error','Use MM/YY');ok=false}else{ const [m,y]=exp.split('/'); const expDate=new Date(2000+ +y, +m); if(expDate<new Date()){setErr('expiration-date-error','Card expired');ok=false}else clearErr('expiration-date-error'); }
    if(!/^\d{3,4}$/.test(cvv)){setErr('cvv-error','CVV must be 3-4 digits');ok=false}else clearErr('cvv-error');
  }
  if(pay==='upi'){ const u=$('upiId').value.trim(); if(u && !/^[\w.-]+@[\w]+$/.test(u)){ showToast('Enter valid UPI ID like name@okhdfcbank'); ok=false; } }
  if(!$('agree').checked){setErr('agree-error','Please accept Terms & Privacy');ok=false}else clearErr('agree-error');
  return ok; }
document.querySelectorAll('.next').forEach(b=>b.onclick=()=>{ if(current===0&&validate1())showStep(1); else if(current===1&&validate2())showStep(2); });
document.querySelectorAll('.prev').forEach(b=>b.onclick=()=>showStep(current-1));
['name','email','phone','address','city','state','zip','card-name','cvv'].forEach(id=>{ $(id)?.addEventListener('input',()=>{clearErr(id+'-error');saveDraft();}); });
// Card formatting + brand
$('card-number').addEventListener('input',e=>{ const d=e.target.value.replace(/\D/g,'').slice(0,16); e.target.value=d.replace(/(\d{4})(?=\d)/g,'$1 '); const [b,icon]=brand(d); $('cardBrand').textContent=b; $('cardIcon').textContent=icon; clearErr('card-number-error'); });
$('expiration-date').addEventListener('input',e=>{ let v=e.target.value.replace(/\D/g,'').slice(0,4); if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2); e.target.value=v; });
$('cvv').addEventListener('input',e=>{ e.target.value=e.target.value.replace(/\D/g,'').slice(0,4); });
$('cvvHelp').onclick=()=>showToast('CVV is the 3-digit number on the back of your card (4 digits on front for Amex).');
document.querySelectorAll('input[name="pay"]').forEach(r=>r.addEventListener('change',()=>{ const v=r.value; document.querySelectorAll('.pay').forEach(p=>p.classList.toggle('active',p.querySelector('input').checked));
  $('cardFields').hidden=v!=='card'; $('upiFields').hidden=v!=='upi'; $('codFields').hidden=v!=='cod'; codFee=v==='cod'?49:0; updateTotals(); }));
// Promo
$('applyPromo').onclick=()=>{ const code=$('promoInput').value.trim().toUpperCase(); if(promoApplied){showToast('Promo already applied');return;}
  if(code==='KCS50'){ discount=Math.round(SUBTOTAL*0.5); promoApplied=true; $('promoMsg').textContent='✅ KCS50 applied — 50% OFF!'; }
  else if(code==='WELCOME10'){ discount=Math.round(SUBTOTAL*0.10); promoApplied=true; $('promoMsg').textContent='✅ WELCOME10 applied — 10% OFF!'; }
  else { $('promoMsg').textContent='❌ Invalid code. Try KCS50 or WELCOME10'; $('promoMsg').style.color='#f87171'; return; }
  $('promoMsg').style.color='#22c55e'; updateTotals(); };
function updateTotals(){ const total=SUBTOTAL-discount+codFee; $('discount').textContent='− '+fmt(discount); $('codFee').textContent=codFee?fmt(codFee):'₹0'; $('grandTotal').textContent=fmt(total); $('payTotal').textContent=fmt(total); $('subtotal').textContent=fmt(SUBTOTAL); }
function showToast(m){ const t=$('toast'); t.textContent=m; t.hidden=false; setTimeout(()=>t.hidden=true,3500); }
function saveDraft(){ try{ localStorage.setItem('kcs_checkout', JSON.stringify({name:$('name').value,email:$('email').value,phone:$('phone').value,address:$('address').value,city:$('city').value,state:$('state').value,zip:$('zip').value,step:current})); }catch(e){} }
function loadDraft(){ try{ const d=JSON.parse(localStorage.getItem('kcs_checkout')||'null'); if(!d)return; ['name','email','phone','address','city','state','zip'].forEach(k=>{ if(d[k])$(k).value=d[k]; }); if(d.step)showStep(d.step); }catch(e){} }
form.addEventListener('submit', async e=>{ e.preventDefault(); if(!validate1()||!validate2()||!validate3()){ showStep(!validate1()?0:!validate2()?1:2); return; }
  const btn=$('payBtn'); btn.disabled=true; btn.textContent='Processing...'; $('loading').hidden=false;
  // DEMO: never send real card data anywhere. We only log masked data.
  const masked='**** **** **** '+$('card-number').value.slice(-4);
  console.log('DEMO CHECKOUT (masked):', {name:$('name').value, email:$('email').value, city:$('city').value, card:masked, total:$('grandTotal').textContent});
  await new Promise(r=>setTimeout(r,1400));
  $('loading').hidden=true; btn.disabled=false;
  const oid='KCS-'+Math.floor(100000+Math.random()*900000);
  $('orderId').textContent='Order ID: '+oid+' • A receipt was sent to '+$('email').value;
  $('receipt').innerHTML=`<b>Items:</b> Web Dev Pro Course + Templates Pack<br><b>Total Paid:</b> ${$('grandTotal').textContent} • <b>Method:</b> ${document.querySelector('input[name="pay"]:checked').value.toUpperCase()}<br><b>Card:</b> ${document.querySelector('input[name="pay"]:checked').value==='card'?masked:'—'}`;
  $('successBox').hidden=false; showToast('✅ Payment successful! (Demo)');
  localStorage.removeItem('kcs_checkout'); form.querySelectorAll('.step').forEach(s=>s.style.display='none');
});
$('newOrder').onclick=()=>{ form.reset(); $('successBox').hidden=true; document.querySelectorAll('.step').forEach(s=>s.style.display=''); discount=0; promoApplied=false; $('promoMsg').textContent=''; updateTotals(); showStep(0); };
$('themeBtn').onclick=()=>{ document.body.classList.toggle('light'); $('themeBtn').textContent=document.body.classList.contains('light')?'☀️ Light':'🌙 Dark'; };
updateTotals(); loadDraft(); showStep(0);
