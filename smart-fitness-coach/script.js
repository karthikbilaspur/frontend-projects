const API='https://www.themealdb.com/api/json/v1/1';
const $=id=>document.getElementById(id);
let goal='lose', savedPlan=null;

// Nav
document.querySelector('.nav-toggle').addEventListener('click',()=>{document.querySelector('.nav-toggle').classList.toggle('active');document.querySelector('.nav-links').classList.toggle('active')});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();t.scrollIntoView({behavior:'smooth'});document.querySelector('.nav-links').classList.remove('active')}));
$('to-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// Helpers
async function fetchJSON(url){const r=await fetch(url);return r.json()}
function mealCard(m,sub=''){return `<article class="meal-card" data-id="${m.idMeal}"><img src="${m.strMealThumb}" alt=""><h3>${m.strMeal}</h3><p>${sub||m.strCategory||''} ${m.strArea? '• '+m.strArea:''}</p></article>`}
function showMeals(meals,label=''){const c=$('meal-container');if(!meals||!meals.length){c.innerHTML='<p class="muted center">No meals found. Try another search.</p>';$('result-count').textContent='';return}c.innerHTML=meals.slice(0,12).map(m=>mealCard(m)).join('');$('result-count').textContent=`Showing ${Math.min(meals.length,12)} of ${meals.length} ${label}`;bindMealCards()}
function bindMealCards(){document.querySelectorAll('.meal-card').forEach(el=>el.addEventListener('click',()=>showDetail(el.dataset.id)))}
async function showDetail(id){const d=await fetchJSON(`${API}/lookup.php?i=${id}`);const m=d.meals[0];const ing=[];for(let i=1;i<=20;i++){if(m['strIngredient'+i])ing.push(`<li>${m['strIngredient'+i]} — ${m['strMeasure'+i]||''}</li>`);else break}
$('meal-detail').innerHTML=`<div class="meal-detail"><img src="${m.strMealThumb}"><h2>${m.strMeal}</h2><p>${m.strCategory} • ${m.strArea}</p><p>${m.strInstructions}</p><h3>Ingredients</h3><ul>${ing.join('')}</ul>${m.strYoutube?`<p><a href="${m.strYoutube}" target="_blank">▶ Watch Video Recipe</a></p>`:''}<button class="btn btn-primary" onclick="document.getElementById('meal-detail').innerHTML=''">Close</button></div>`;$('meal-detail').scrollIntoView({behavior:'smooth'})}
async function heroMeal(){try{const d=await fetchJSON(`${API}/random.php`);const m=d.meals[0];$('hero-meal').innerHTML=`<img src="${m.strMealThumb}"><div class="hero-card-body"><h3>${m.strMeal}</h3><p class="muted">${m.strCategory} • ${m.strArea}</p><button class="btn btn-primary" onclick="document.querySelector('#meals').scrollIntoView({behavior:'smooth'})">View Recipe</button></div>`}catch(e){$('hero-meal').innerHTML='<p class="muted">Connect to internet to load meals.</p>'}}
heroMeal(); $('hero-random').addEventListener('click',heroMeal);

// Search / filters
$('search-form').addEventListener('submit',async e=>{e.preventDefault();const q=$('search-input').value.trim();if(!q)return;const d=await fetchJSON(`${API}/search.php?s=${encodeURIComponent(q)}`);showMeals(d.meals,'results')});
$('category-select').addEventListener('change',async e=>{if(!e.target.value)return;const d=await fetchJSON(`${API}/filter.php?c=${e.target.value}`);showMeals(d.meals,e.target.value)});
$('area-select').addEventListener('change',async e=>{if(!e.target.value)return;const d=await fetchJSON(`${API}/filter.php?a=${e.target.value}`);showMeals(d.meals,e.target.value)});
let ingTimer; $('ingredient-input').addEventListener('input',e=>{clearTimeout(ingTimer);ingTimer=setTimeout(async()=>{const v=e.target.value.trim();if(!v)return;const d=await fetchJSON(`${API}/filter.php?i=${encodeURIComponent(v)}`);showMeals(d.meals,'with '+v)},400)});
$('get-meal').addEventListener('click',async()=>{const d=await fetchJSON(`${API}/random.php`);showMeals(d.meals,'random pick');showDetail(d.meals[0].idMeal)});
$('clear-meals').addEventListener('click',()=>{$('meal-container').innerHTML='<p class="muted center">Cleared. Search again.</p>';$('meal-detail').innerHTML='';$('result-count').textContent='';$('search-form').reset()});

// Plan
document.querySelectorAll('#goal-row .choice').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('#goal-row .choice').forEach(x=>x.classList.remove('active'));b.classList.add('active');goal=b.dataset.goal}));
const WORKOUTS={CrossFit:{title:'CrossFit — 60 min',desc:'Warm-up 10 min • WOD: squats, push-ups, burpees, kettlebell • Cool-down + stretch 10 min',tip:'Eat protein within 1 hour after training.'},Yoga:{title:'Yoga — 45 min',desc:'Sun salutations • Balance + flexibility flow • Breathwork + 5 min meditation',tip:'Light breakfast before, full meal after.'},Pilates:{title:'Pilates — 50 min',desc:'Core activation • Plank series • Glute + posture work • Stretch',tip:'Keep meals light — avoid heavy food 1 hr before.'},Rest:{title:'Rest Day — Recovery',desc:'20 min walk • Full-body stretch • 8 hrs sleep • Hydrate 2-3L',tip:'Focus on protein + vegetables for recovery.'}};
$('plan-form').addEventListener('submit',async e=>{
 e.preventDefault();const diet=$('diet').value, workout=$('workout').value, name=$('name').value.trim(), kcal=$('calories').value;
 const w=WORKOUTS[workout];$('plan-title').textContent=name?`${name}'s Plan — ${goal==='lose'?'Lose Weight':goal==='gain'?'Gain Muscle':'Stay Fit'}`:`Your Plan — ${goal==='lose'?'Lose Weight':goal==='gain'?'Gain Muscle':'Stay Fit'}`;$('plan-meta').textContent=`${kcal} kcal • ${diet==='any'?'Any diet':diet} • ${workout}`;
 $('plan-workout').innerHTML=`<i class="fa-solid fa-person-running"></i><div><b>${w.title}</b><p>${w.desc}</p><p><b>Coach tip:</b> ${w.tip}</p></div>`;
 $('plan-meals').innerHTML='<p class="muted">Building your meals...</p>';$('plan-actions').classList.remove('hidden');
 try{
  const cat = diet==='any' ? (goal==='gain'?'Chicken':goal==='lose'?'Vegetarian':'Chicken') : diet;
  const d=await fetchJSON(`${API}/filter.php?c=${cat}`);const picks=[...d.meals].sort(()=>Math.random()-.5).slice(0,3);const labels=['🌅 Breakfast','☀️ Lunch','🌙 Dinner'];
  $('plan-meals').innerHTML=picks.map((m,i)=>`<div class="plan-meal" data-id="${m.idMeal}"><img src="${m.strMealThumb}"><div><small>${labels[i]} • ~${Math.round(kcal/3)} kcal</small><b>${m.strMeal}</b><small>Tap to view full recipe ↓</small></div></div>`).join('');
  savedPlan={goal,diet,workout,kcal,name,meals:picks};
  document.querySelectorAll('.plan-meal').forEach(el=>el.addEventListener('click',()=>showDetail(el.dataset.id)));
 }catch(err){$('plan-meals').innerHTML='<p class="muted">Could not load meals. Check internet and try again.</p>'}
});
$('new-plan').addEventListener('click',()=>$('plan-form').dispatchEvent(new Event('submit')));
$('save-plan').addEventListener('click',()=>{if(savedPlan){localStorage.setItem('fitzone-plan',JSON.stringify(savedPlan));$('saved-msg').classList.remove('hidden')}});
$('print-plan').addEventListener('click',()=>window.print());
const saved=localStorage.getItem('fitzone-plan');if(saved){try{const s=JSON.parse(saved);$('saved-msg').textContent='✓ You have a saved plan from last time. Generate a new one anytime.';$('saved-msg').classList.remove('hidden')}catch(e){}}
document.querySelectorAll('[data-pick-workout]').forEach(b=>b.addEventListener('click',()=>{$('workout').value=b.dataset.pickWorkout;document.getElementById('plan').scrollIntoView({behavior:'smooth'})}));
document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{$('plan-chosen').textContent=`You chose ${b.dataset.plan} — Welcome to FitZone! Now build your plan above.`}));

// Contact
$('contact-form').addEventListener('submit',e=>{e.preventDefault();const n=$('name2').value.trim(),em=$('email').value.trim(),msg=$('message').value.trim();if(!n||!em||!msg){$('contact-msg').textContent='Please fill name, email and message.';return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){$('contact-msg').textContent='Please enter a valid email.';return}$('contact-msg').textContent=`Thanks ${n}! Your message was received. We'll reply to ${em}.`;e.target.reset()});
