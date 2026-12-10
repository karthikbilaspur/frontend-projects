/* Fitness Studio Hub — script.js
   NO frameworks. Only small vanilla-JS "libraries" written below:
   Lib 1: Store (localStorage) | Lib 2: Toast | Lib 3: Slider | Lib 4: Validator | Lib 5: Chatbot
   External libraries: NONE. Everything is plain JS so it runs by opening index.html.
*/
'use strict';
/* ---------- Lib 1: Store ---------- */
const Store = {
  get(k, fallback){ try{ const v = JSON.parse(localStorage.getItem(k)); return v ?? fallback; }catch{ return fallback; } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)); }
};
/* ---------- Lib 2: Toast ---------- */
const Toast = {
  el: document.getElementById('toast'), timer: null,
  show(msg){ this.el.textContent = msg; this.el.classList.add('show'); clearTimeout(this.timer); this.timer = setTimeout(()=>this.el.classList.remove('show'), 2600); }
};
/* ---------- Data ---------- */
const DEFAULTS = [
  {name:'Emily Doe', role:'Yoga Enthusiast', cat:'success-stories', rating:5, img:'https://randomuser.me/api/portraits/women/65.jpg', text:'I lost 8kg in 3 months. The coaches actually check your form instead of just counting reps.', fav:false, created:5},
  {name:'John Smith', role:'Fitness Coach', cat:'customer-feedback', rating:4, img:'https://randomuser.me/api/portraits/men/32.jpg', text:'Clean equipment, good class timings, and support replies fast. Booking could be a bit smoother.', fav:false, created:4},
  {name:'Sarah Lee', role:'Pilates Instructor', cat:'success-stories', rating:5, img:'https://randomuser.me/api/portraits/women/42.jpg', text:'After my injury, the team built a safe plan for me. I am stronger now than before it.', fav:false, created:3},
  {name:'Arjun Patel', role:'Beginner', cat:'customer-feedback', rating:4, img:'https://randomuser.me/api/portraits/men/75.jpg', text:'As a beginner I felt welcome from day one. The intro session made everything less scary.', fav:false, created:2},
  {name:'Maya Rao', role:'Marathon Runner', cat:'success-stories', rating:5, img:'https://randomuser.me/api/portraits/women/68.jpg', text:'My 10K time dropped by 6 minutes with their strength + mobility plan.', fav:false, created:1},
];
let testimonials = Store.get('fsh_testimonials', DEFAULTS);
let tickets = Store.get('fsh_tickets', []);
const $ = id => document.getElementById(id);
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- Lib 3: Slider (vanilla replacement for Swiper) ---------- */
const Slider = {
  index: 0, timer: null, perView: 3,
  perViewFromUI(){ return +$('slides-per-view').value || 3; },
  max(list){ return Math.max(0, list.length - this.perViewFromUI()); },
  go(i, list){ this.index = Math.max(0, Math.min(i, this.max(list))); this.paint(list); },
  next(list){ this.go(this.index >= this.max(list) ? 0 : this.index + 1, list); },
  prev(list){ this.go(this.index <= 0 ? this.max(list) : this.index - 1, list); },
  paint(list){
    const track = $('testimonial-track'); if(!track) return;
    track.style.transform = `translateX(-${this.index * (100 / this.perViewFromUI() + 0)}%)`; // fallback, corrected below
    // Simpler robust layout: show a window of cards (no transform math bugs)
    const start = this.index, end = start + this.perViewFromUI();
    [...track.children].forEach((el, i)=>{ el.style.display = (i >= start && i < end) ? '' : 'none'; });
    const dots = $('slider-dots'); dots.innerHTML = '';
    for(let i = 0; i <= this.max(list); i++){ const b = document.createElement('button'); b.type='button'; b.setAttribute('aria-label','Go to slide '+(i+1)); if(i===this.index) b.classList.add('active'); b.onclick = ()=>this.go(i, list); dots.appendChild(b); }
  },
  autoplay(list){
    clearInterval(this.timer);
    if($('autoplay-enabled').checked) this.timer = setInterval(()=>this.next(list), +$('autoplay-delay').value || 4000);
  }
};
/* ---------- Testimonials: filter / sort / render ---------- */
let favOnly = false;
function filtered(){
  const cat = $('category-filter').value, rate = $('rating-filter').value, q = $('testimonial-search').value.toLowerCase(), sort = $('sort-filter').value;
  let list = testimonials.filter(t => (cat==='all'||t.cat===cat) && (rate==='all'||String(t.rating)===rate) && (t.name+t.role+t.text).toLowerCase().includes(q) && (!favOnly||t.fav));
  if(sort==='highest') list = [...list].sort((a,b)=>b.rating-a.rating);
  if(sort==='name') list = [...list].sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==='newest') list = [...list].sort((a,b)=>b.created-a.created);
  return list;
}
function renderTestimonials(){
  const list = filtered();
  $('no-results').hidden = list.length > 0;
  $('testimonial-track').innerHTML = list.map(t => {
    const idx = testimonials.indexOf(t);
    return `<article class="testimonial-card">
      <img src="${t.img}" alt="${esc(t.name)}" loading="lazy" onerror="this.src='https://randomuser.me/api/portraits/women/44.jpg'">
      <div class="stars">${stars(t.rating)}</div><p>${esc(t.text)}</p><h3>${esc(t.name)}</h3><span>${esc(t.role)}</span><br>
      <span class="badge">${t.cat==='success-stories'?'Success Story':'Customer Feedback'}</span>
      <div class="card-actions"><button type="button" class="${t.fav?'active':''}" onclick="toggleFav(${idx})">${t.fav?'★ Favourited':'☆ Favourite'}</button><button type="button" onclick="needHelp('${esc(t.name)}')">Need help like this?</button></div>
    </article>`;
  }).join('');
  Slider.index = Math.min(Slider.index, Slider.max(list)); Slider.paint(list); Slider.autoplay(list);
  const avg = list.length ? (list.reduce((s,t)=>s+t.rating,0)/list.length).toFixed(1) : '—';
  $('stat-avg').textContent = avg + ' ★'; $('stat-count').textContent = list.length;
}
window.toggleFav = i => { testimonials[i].fav = !testimonials[i].fav; Store.set('fsh_testimonials', testimonials); renderTestimonials(); };
window.needHelp = name => { document.querySelector('#support').scrollIntoView({behavior:'smooth'}); $('description').value = `Hi, I saw ${name}'s story and I need similar help: `; Toast.show('Support form pre-filled from testimonial'); };
['category-filter','rating-filter','sort-filter','testimonial-search'].forEach(id => $(id).addEventListener('input', ()=>{ Slider.index = 0; renderTestimonials(); }));
$('clear-filters').onclick = ()=>{ $('category-filter').value='all'; $('rating-filter').value='all'; $('sort-filter').value='newest'; $('testimonial-search').value=''; favOnly=false; $('fav-only-btn').setAttribute('aria-pressed','false'); Slider.index=0; renderTestimonials(); };
$('prev-btn').onclick = ()=>Slider.prev(filtered()); $('next-btn').onclick = ()=>Slider.next(filtered());
$('shuffle-btn').onclick = ()=>{ testimonials.sort(()=>Math.random()-.5); Store.set('fsh_testimonials', testimonials); renderTestimonials(); Toast.show('Stories shuffled'); };
$('fav-only-btn').onclick = e => { favOnly = !favOnly; e.currentTarget.setAttribute('aria-pressed', String(favOnly)); renderTestimonials(); };
$('autoplay-enabled').onchange = ()=>renderTestimonials();
$('autoplay-delay').oninput = e => { $('delay-label').textContent = (+e.target.value/1000).toFixed(1)+'s'; renderTestimonials(); };
$('slides-per-view').onchange = ()=>renderTestimonials();
$('testimonial-submission-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('testimonial-name').value.trim(), text = $('testimonial-text').value.trim();
  if(!name || !text) return Toast.show('Please add your name and testimonial');
  testimonials.unshift({name, role:$('testimonial-role').value.trim()||'Member', cat:$('testimonial-category').value, rating:+$('testimonial-rating').value, img:'https://randomuser.me/api/portraits/women/44.jpg', text, fav:false, created:Date.now()});
  Store.set('fsh_testimonials', testimonials); e.target.reset(); renderTestimonials(); Toast.show('Thanks! Your testimonial was added.');
});
$('reset-testimonials').onclick = ()=>{ testimonials = [...DEFAULTS]; Store.set('fsh_testimonials', testimonials); renderTestimonials(); Toast.show('Testimonials reset'); };
$('export-btn').onclick = ()=>{
  const blob = new Blob([JSON.stringify(testimonials, null, 2)], {type:'application/json'}); const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'testimonials.json'; a.click(); URL.revokeObjectURL(a.href);
};
/* ---------- Lib 4: Validator ---------- */
const Validator = {
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  err(id, msg){ $(id+'-error').textContent = msg || ''; return !msg; }
};
const PRIORITY = { technical:[['low','Low'],['medium','Medium'],['high','High']], billing:[['medium','Medium'],['high','High']], general:[['low','Low'],['medium','Medium']] };
$('issue-category').addEventListener('change', ()=>{
  const opts = PRIORITY[$('issue-category').value] || [];
  $('priority-level').innerHTML = '<option value="">Select Priority</option>' + opts.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
});
$('description').addEventListener('input', e => { $('desc-count').textContent = `${e.target.value.length} / 500 characters`; if(e.target.value.length > 500) e.target.value = e.target.value.slice(0,500); });
$('attachment').addEventListener('change', e => {
  const f = e.target.files[0]; if(!f) return $('file-info').textContent = '';
  const okType = /\.(jpg|jpeg|png|pdf)$/i.test(f.name); const okSize = f.size <= 5*1024*1024;
  $('file-info').textContent = `${f.name} — ${(f.size/1024).toFixed(0)} KB ${(!okType||!okSize)?'(not allowed: use JPG/PNG/PDF under 5MB)':''}`;
  Validator.err('attachment', (!okType||!okSize) ? 'Use JPG/PNG/PDF under 5MB' : '');
});
/* ---------- Tickets ---------- */
function renderTickets(){
  const q = ($('ticket-search').value||'').toLowerCase(), st = $('ticket-status').value;
  const list = tickets.filter(t => (st==='all'||t.status===st) && (t.name+t.description+t.category).toLowerCase().includes(q));
  $('stat-tickets').textContent = tickets.length;
  $('ticket-list').innerHTML = list.length ? list.map((t,i) => `<div class="ticket-card"><div><b>${esc(t.name)}</b> • ${esc(t.category)} • <span class="pill ${t.priority==='high'?'high':t.priority==='medium'?'med':'low'}">${esc(t.priority)}</span><br><small>${esc(t.description.slice(0,120))}</small><br><small>${t.date} • ${t.status}</small></div><button type="button" onclick="toggleTicket(${tickets.indexOf(t)})">${t.status==='open'?'Mark Resolved':'Reopen'}</button></div>`).join('') : '<p>No tickets yet. Raise one above.</p>';
}
window.toggleTicket = i => { tickets[i].status = tickets[i].status==='open'?'resolved':'open'; Store.set('fsh_tickets', tickets); renderTickets(); };
$('ticket-search').addEventListener('input', renderTickets); $('ticket-status').addEventListener('change', renderTickets);
$('clear-tickets').onclick = ()=>{ tickets=[]; Store.set('fsh_tickets', tickets); renderTickets(); Toast.show('All tickets cleared'); };
$('support-form').addEventListener('submit', e => {
  e.preventDefault(); let ok = true;
  const name=$('name').value.trim(), email=$('email').value.trim(), desc=$('description').value.trim();
  ok = Validator.err('name', !name?'Name is required':'') && ok;
  ok = Validator.err('email', !Validator.email(email)?'Enter a valid email':'') && ok;
  ok = Validator.err('issue-category', !$('issue-category').value?'Pick a category':'') && ok;
  ok = Validator.err('priority-level', !$('priority-level').value?'Pick a priority':'') && ok;
  ok = Validator.err('description', !desc?'Description is required':'') && ok;
  $('error-message').hidden = ok; $('success-message').hidden = true;
  if(!ok) return;
  $('progress-indicator').hidden = false;
  setTimeout(()=>{
    $('progress-indicator').hidden = true; $('success-message').hidden = false;
    tickets.unshift({name, email, category:$('issue-category').value, priority:$('priority-level').value, description:desc, status:'open', date:new Date().toLocaleString()});
    Store.set('fsh_tickets', tickets); e.target.reset(); $('priority-level').innerHTML='<option value="">Pick a category first</option>'; $('desc-count').textContent='0 / 500 characters'; renderTickets(); Toast.show('Ticket created!');
  }, 700);
});
/* ---------- Lib 5: Chatbot ---------- */
function chatReply(q){
  q = q.toLowerCase();
  if(q.includes('price')||q.includes('cost')||q.includes('fee')) return 'Plans start from ₹999/month. Use the Support form for a custom quote.';
  if(q.includes('timing')||q.includes('open')||q.includes('time')) return 'We are open 6 AM – 10 PM, all days.';
  if(q.includes('testimonial')) return 'Scroll up — filter testimonials and submit your own with the Share your story form.';
  if(q.includes('support')||q.includes('help')||q.includes('ticket')) return 'Fill the Support form on this page. Billing tickets are Medium or higher priority.';
  return 'Got it! For a detailed answer, please submit the Support form and we will reply within 24 hours.';
}
function sendChat(text){
  const log = $('chatbot-response'); if(!text.trim()) return;
  log.innerHTML += `<p><b>You:</b> ${esc(text)}</p><p><b>Studio:</b> ${chatReply(text)}</p>`; log.scrollTop = log.scrollHeight;
}
$('chatbot-send-btn').onclick = ()=>{ const v = $('chatbot-input').value; sendChat(v); $('chatbot-input').value=''; };
$('chatbot-input').addEventListener('keydown', e => { if(e.key==='Enter'){ e.preventDefault(); $('chatbot-send-btn').click(); } });
document.querySelectorAll('.chip').forEach(c => c.onclick = ()=>sendChat(c.dataset.q));
/* ---------- Theme + Language ---------- */
const savedTheme = Store.get('fsh_theme', 'light'); document.documentElement.dataset.theme = savedTheme; $('theme-toggle').textContent = savedTheme==='dark' ? '☀️ Light' : '🌙 Dark';
$('theme-toggle').onclick = ()=>{
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next; Store.set('fsh_theme', next); $('theme-toggle').textContent = next==='dark' ? '☀️ Light' : '🌙 Dark';
};
$('language-selector').onchange = e => Toast.show(e.target.value==='en' ? 'Language set to English (demo)' : 'Language selector is a demo — labels stay in English');
/* ---------- Keyboard ---------- */
document.addEventListener('keydown', e => { if(e.key==='ArrowLeft') Slider.prev(filtered()); if(e.key==='ArrowRight') Slider.next(filtered()); });
/* ---------- Init ---------- */
renderTestimonials(); renderTickets();
