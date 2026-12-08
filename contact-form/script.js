// KarthikCodingSolutions - Advanced Contact Form Level 3
// Config: replace with your real endpoint, e.g. https://formspree.io/f/xxxx
const FORM_ENDPOINT = ''; // empty = demo mode (simulated success)
const $ = id => document.getElementById(id);
const form = $('contact-form'), steps = [...document.querySelectorAll('.step')];
const fill = $('progress-bar-fill'), progressText = $('progressText');
const fileInput = $('file-upload'); let selectedFile = null;

const i18n = {
  en: { heroTitle:'Contact Us', heroSub:'Tell us about your project. We reply within 24 hours.', step1Label:'General', step2Label:'Details', step3Label:'Message', step1Title:'1. General Information', step2Title:'2. Additional Information', step3Title:'3. Message & File', name:'Full Name *', email:'Email *', phone:'Phone', subject:'Subject *', priority:'Priority', message:'Message *', fileLabel:'File Upload (JPG, PNG, PDF — max 5MB)', dropText:'Drag & drop file here', orBrowse:'or click to browse', agree:'I agree to be contacted about my inquiry *', next:'Next →', prev:'← Previous', submit:'Send Message →', thanksTitle:'Thank you for contacting us!', thanksSub:"We'll get back to you soon.", fillAll:'Please fill out all required fields.', invalidEmail:'Please enter a valid email address.', invalidPhone:'Please enter a valid phone number.', enterMessage:'Please enter a message (min 10 characters).', invalidFile:'Invalid file. Use JPG, PNG or PDF under 5MB.', agreeReq:'Please tick the agreement checkbox.', sent:'✅ Message sent successfully!', failed:'❌ Could not send. Saved as draft — try again.' },
  es: { heroTitle:'Contáctanos', heroSub:'Cuéntanos sobre tu proyecto. Respondemos en 24 horas.', step1Label:'General', step2Label:'Detalles', step3Label:'Mensaje', step1Title:'1. Información General', step2Title:'2. Información Adicional', step3Title:'3. Mensaje y Archivo', name:'Nombre Completo *', email:'Correo *', phone:'Teléfono', subject:'Asunto *', priority:'Prioridad', message:'Mensaje *', fileLabel:'Subir Archivo (JPG, PNG, PDF — máx 5MB)', dropText:'Arrastra y suelta aquí', orBrowse:'o haz clic', agree:'Acepto ser contactado sobre mi consulta *', next:'Siguiente →', prev:'← Anterior', submit:'Enviar Mensaje →', thanksTitle:'¡Gracias por contactarnos!', thanksSub:'Te responderemos pronto.', fillAll:'Por favor completa todos los campos.', invalidEmail:'Ingresa un correo válido.', invalidPhone:'Ingresa un teléfono válido.', enterMessage:'Ingresa un mensaje (mín 10 caracteres).', invalidFile:'Archivo inválido. Usa JPG, PNG o PDF menor a 5MB.', agreeReq:'Marca la casilla de acuerdo.', sent:'✅ ¡Mensaje enviado!', failed:'❌ No se pudo enviar. Guardado como borrador.' },
  fr: { heroTitle:'Contactez-nous', heroSub:'Parlez-nous de votre projet. Réponse sous 24h.', step1Label:'Général', step2Label:'Détails', step3Label:'Message', step1Title:'1. Informations Générales', step2Title:'2. Informations Supplémentaires', step3Title:'3. Message & Fichier', name:'Nom Complet *', email:'Email *', phone:'Téléphone', subject:'Objet *', priority:'Priorité', message:'Message *', fileLabel:'Téléversement (JPG, PNG, PDF — max 5Mo)', dropText:'Glissez-déposez ici', orBrowse:'ou cliquez', agree:"J'accepte d'être contacté *", next:'Suivant →', prev:'← Précédent', submit:'Envoyer →', thanksTitle:'Merci de nous avoir contactés !', thanksSub:'Nous vous répondrons bientôt.', fillAll:'Veuillez remplir tous les champs.', invalidEmail:'Veuillez entrer un email valide.', invalidPhone:'Veuillez entrer un téléphone valide.', enterMessage:'Veuillez entrer un message (min 10 caractères).', invalidFile:'Fichier invalide. JPG, PNG ou PDF < 5Mo.', agreeReq:'Cochez la case.', sent:'✅ Message envoyé !', failed:'❌ Échec. Brouillon sauvegardé.' }
};
const t = k => i18n[$('language').value]?.[k] || i18n.en[k];
function applyLang(){ document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.dataset.i18n; if(i18n[$('language').value][k]) el.textContent=i18n[$('language').value][k]; }); }
$('language').addEventListener('change', applyLang);

let current = 0;
function showStep(n){
  current=n; steps.forEach((s,i)=>s.classList.toggle('active', i===n));
  document.querySelectorAll('[data-step-dot]').forEach(d=>d.classList.toggle('active', +d.dataset.stepDot-1<=n));
  const pct=[33,66,100][n]; fill.style.width=pct+'%'; progressText.textContent=`Step ${n+1} of 3 — ${pct}%`;
  const h=['step1Heading','step2Heading','step3Heading'][n]; setTimeout(()=>$(h)?.focus(),50);
  saveDraft();
}
function setErr(id,msg){ const e=$(id); if(e) e.textContent=msg||''; const inp=e?.previousElementSibling; if(inp) inp.classList.toggle('invalid', !!msg); }
function clearErr(id){ setErr(id,''); }
['name','email','phone','subject','message'].forEach(id=>{ $(id)?.addEventListener('input', ()=>{ clearErr(id+'-error'); saveDraft(); }); });
$('message')?.addEventListener('input', e=>{ $('charCount').textContent=`${e.target.value.length} / 500`; });
const validEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const validPhone=v=>v===''||/^[+0-9\s-]{7,15}$/.test(v);

function validateStep1(){
  let ok=true; const name=$('name').value.trim(), email=$('email').value.trim(), phone=$('phone').value.trim(), subj=$('subject').value;
  if(!name){ setErr('name-error', t('fillAll')); ok=false; } else clearErr('name-error');
  if(!validEmail(email)){ setErr('email-error', t('invalidEmail')); ok=false; } else clearErr('email-error');
  if(!validPhone(phone)){ setErr('phone-error', t('invalidPhone')); ok=false; } else clearErr('phone-error');
  if(!subj){ setErr('subject-error', t('fillAll')); ok=false; } else clearErr('subject-error');
  return ok;
}
function renderDynamic(){
  const subj=$('subject').value; const box=$('dynamic-fields');
  const map={
    'Sales Inquiry': `<div class="grid2"><div class="field"><label for="company">Company *</label><input id="company" placeholder="Your company"></div><div class="field"><label for="budget">Budget</label><select id="budget"><option>Under $500</option><option>$500 - $2000</option><option>$2000+</option></select></div></div><div class="field"><label for="timeline">Timeline</label><input id="timeline" placeholder="e.g. Within 2 weeks"></div>`,
    'Support Request': `<div class="grid2"><div class="field"><label for="orderId">Order / Ticket ID</label><input id="orderId" placeholder="e.g. ORD-1234"></div><div class="field"><label for="issueType">Issue Type</label><select id="issueType"><option>Bug</option><option>Payment</option><option>Account</option><option>Other</option></select></div></div>`,
    'General Inquiry': `<div class="field"><label for="topic">Topic</label><input id="topic" placeholder="What is it about?"></div>`
  };
  box.innerHTML = map[subj] || '<p class="muted">Select a Subject in Step 1 to see relevant fields.</p>';
  $('dynamicHint').textContent = subj ? `Showing fields for: ${subj}` : 'Fields change based on your Subject.';
}
function validateStep2(){
  const company=$('company'); if(company && !company.value.trim()){ showToast(t('fillAll')); company.focus(); return false; } return true;
}
function validateStep3(){
  let ok=true; const msg=$('message').value.trim();
  if(msg.length<10){ setErr('message-error', t('enterMessage')); ok=false; } else clearErr('message-error');
  if(!$('agree').checked){ setErr('agree-error', t('agreeReq')); ok=false; } else clearErr('agree-error');
  return ok;
}
$('next-step-1').onclick=()=>{ if(validateStep1()){ renderDynamic(); showStep(1); } };
$('prev-step-1').onclick=()=>showStep(0);
$('next-step-2').onclick=()=>{ if(validateStep2()) showStep(2); };
$('prev-step-2').onclick=()=>showStep(1);

function validFile(f){ return ['image/jpeg','image/png','application/pdf'].includes(f.type) && f.size<=5*1024*1024; }
function handleFile(f){ if(!f) return; if(!validFile(f)){ setErr('file-error', t('invalidFile')); return; } clearErr('file-error'); selectedFile=f; const prev=$('file-preview');
  if(f.type.startsWith('image/')){ const r=new FileReader(); r.onload=()=>{ prev.innerHTML=`<div class="file-item"><img src="${r.result}" alt="Preview"><div><b>${f.name}</b><br><small>${(f.size/1024).toFixed(1)} KB</small></div><button type="button" class="remove" id="removeFile">✕</button></div>`; bindRemove(); }; r.readAsDataURL(f); }
  else { prev.innerHTML=`<div class="file-item"><span style="font-size:28px">📄</span><div><b>${f.name}</b><br><small>${(f.size/1024).toFixed(1)} KB • PDF</small></div><button type="button" class="remove" id="removeFile">✕</button></div>`; bindRemove(); }
}
function bindRemove(){ $('removeFile').onclick=()=>{ selectedFile=null; fileInput.value=''; $('file-preview').innerHTML=''; }; }
$('dropZone').onclick=()=>fileInput.click();
$('dropZone').addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); fileInput.click(); } });
$('dropZone').addEventListener('dragover', e=>{ e.preventDefault(); $('dropZone').classList.add('drag'); });
$('dropZone').addEventListener('dragleave', ()=>$('dropZone').classList.remove('drag'));
$('dropZone').addEventListener('drop', e=>{ e.preventDefault(); $('dropZone').classList.remove('drag'); handleFile(e.dataTransfer.files[0]); });
fileInput.addEventListener('change', e=>handleFile(e.target.files[0]));

function showToast(msg){ const el=$('toast'); el.textContent=msg; el.hidden=false; setTimeout(()=>el.hidden=true, 3500); }
function saveDraft(){ try{ const d={name:$('name').value,email:$('email').value,phone:$('phone').value,subject:$('subject').value,message:$('message').value,step:current}; localStorage.setItem('kcs_contact_draft', JSON.stringify(d)); }catch(e){} }
function loadDraft(){ try{ const d=JSON.parse(localStorage.getItem('kcs_contact_draft')||'null'); if(!d) return; $('name').value=d.name||''; $('email').value=d.email||''; $('phone').value=d.phone||''; $('subject').value=d.subject||''; $('message').value=d.message||''; $('charCount').textContent=`${$('message').value.length} / 500`; if(d.step) showStep(d.step); }catch(e){} }

form.addEventListener('submit', async e=>{
  e.preventDefault();
  // Honeypot: if bot filled hidden field, silently fake success
  const honey = form.querySelector('input[name="website"]').value;
  if(honey){ showThanks(); return; }
  if(!validateStep1() || !validateStep2() || !validateStep3()){ showStep(0); return; }
  const btn=$('submit-form'); btn.disabled=true; btn.textContent='Sending... ⏳';
  const fd=new FormData(form); if(selectedFile) fd.set('file-upload', selectedFile);
  try{
    if(FORM_ENDPOINT){ const res=await fetch(FORM_ENDPOINT,{method:'POST',body:fd}); if(!res.ok) throw new Error('send failed'); }
    else { await new Promise(r=>setTimeout(r,900)); } // demo mode
    showToast(t('sent')); showThanks();
  }catch(err){ showToast(t('failed')); saveDraft(); }
  finally{ btn.disabled=false; btn.textContent=t('submit'); }
});
function showThanks(){
  const s=$('summary'); s.innerHTML=`<b>Name:</b> ${$('name').value} &nbsp; <b>Email:</b> ${$('email').value}<br><b>Subject:</b> ${$('subject').value} &nbsp; <b>Priority:</b> ${$('priority').value}<br><b>Message:</b> ${$('message').value}<br><b>File:</b> ${selectedFile?selectedFile.name:'—'}`;
  form.hidden=true; $('thank-you-page').hidden=false; localStorage.removeItem('kcs_contact_draft');
}
$('sendAnother').onclick=()=>{ form.reset(); selectedFile=null; $('file-preview').innerHTML=''; form.hidden=false; $('thank-you-page').hidden=true; showStep(0); };
$('themeBtn').onclick=()=>{ document.body.classList.toggle('light'); $('themeBtn').textContent=document.body.classList.contains('light')?'☀️ Light':'🌙 Dark'; };
loadDraft(); applyLang(); showStep(0);
