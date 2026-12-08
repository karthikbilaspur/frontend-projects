const PROGRAMS=[
{id:1,name:"Strength Training",emoji:"💪",level:"Beginner",duration:60,calories:450,popularity:98,desc:"Barbells, dumbbells and machines. Learn proper form and build muscle safely."},
{id:2,name:"HIIT Blast",emoji:"🔥",level:"Intermediate",duration:30,calories:550,popularity:92,desc:"Short, intense circuits that burn fat and build cardio in just 30 minutes."},
{id:3,name:"Boxing Fundamentals",emoji:"🥊",level:"Beginner",duration:45,calories:600,popularity:89,desc:"Footwork, pads and combinations. Great cardio, confidence and coordination."},
{id:4,name:"Power Yoga",emoji:"🧘",level:"Intermediate",duration:60,calories:300,popularity:84,desc:"Strength + flexibility + breathwork. Leave calmer and more mobile."},
{id:5,name:"CrossFit-Style WOD",emoji:"🏋️",level:"Advanced",duration:50,calories:650,popularity:87,desc:"Varied daily workouts: lifts, sprints, gymnastics and core."},
{id:6,name:"Zumba / Dance Cardio",emoji:"💃",level:"Beginner",duration:45,calories:480,popularity:80,desc:"Fun dance cardio — no experience needed, just move and sweat."},
{id:7,name:"Mobility & Recovery",emoji:"🦴",level:"Beginner",duration:30,calories:180,popularity:72,desc:"Stretching, foam rolling and joint care. Perfect after heavy training."},
{id:8,name:"Marathon / Run Club",emoji:"🏃",level:"Advanced",duration:75,calories:700,popularity:76,desc:"Group runs, interval sessions and race-day prep with a coach."},
];
const TRAINERS=[
{name:"Aarav Sharma",emoji:"🧑‍🏫",role:"Head Coach — Strength",exp:"8 yrs",specialty:"Powerlifting, muscle gain"},
{name:"Priya Nair",emoji:"👩‍🏫",role:"Yoga & Mobility Coach",exp:"6 yrs",specialty:"Yoga, flexibility, recovery"},
{name:"Rohan Mehta",emoji:"🥊",role:"Boxing Coach",exp:"7 yrs",specialty:"Boxing, HIIT, conditioning"},
{name:"Sneha Rao",emoji:"💪",role:"Personal Trainer",exp:"5 yrs",specialty:"Fat loss, nutrition, beginners"},
];
const PLANS=[
{name:"Starter",monthly:999,features:["Gym floor access","1 group class / week","Locker access","Fitness assessment"],featured:false},
{name:"Pro",monthly:1799,features:["Unlimited group classes","1 PT session / month","Locker + sauna","Nutrition plan"],featured:true},
{name:"Elite",monthly:2999,features:["Unlimited everything","4 PT sessions / month","Sauna + recovery zone","Priority booking"],featured:false},
];
const CLASSES=[
{time:"6:00 AM",name:"HIIT Blast",coach:"Rohan",spots:8},
{time:"7:30 AM",name:"Power Yoga",coach:"Priya",spots:12},
{time:"12:30 PM",name:"Strength Training",coach:"Aarav",spots:10},
{time:"6:00 PM",name:"Boxing Fundamentals",coach:"Rohan",spots:6},
{time:"7:30 PM",name:"Zumba / Dance Cardio",coach:"Sneha",spots:15},
];
let yearly=false, bookings=JSON.parse(localStorage.getItem("forgefit-bookings")||"[]");
function renderPrograms(){
  const q=document.getElementById("search").value.toLowerCase(), lvl=document.getElementById("level-filter").value, sort=document.getElementById("sort").value;
  let list=PROGRAMS.filter(p=>(lvl==="all"||p.level===lvl)&&(p.name+" "+p.desc).toLowerCase().includes(q));
  if(sort==="calories") list.sort((a,b)=>b.calories-a.calories); else if(sort==="duration") list.sort((a,b)=>a.duration-b.duration); else list.sort((a,b)=>b.popularity-a.popularity);
  document.getElementById("result-count").textContent=`${list.length} program(s)`;
  document.getElementById("program-list").innerHTML=list.map(p=>`<article class="program"><div class="cover">${p.emoji}</div><span class="badge">${p.level}</span><h3>${p.name}</h3><p class="muted">${p.desc}</p><div class="meta"><span>⏱ ${p.duration} min</span><span>🔥 ~${p.calories} kcal/hr</span><span>⭐ ${p.popularity}% love it</span></div><div class="card-actions"><button class="btn btn-primary btn-small" data-try="${p.name}">Try Free Class</button><button class="btn btn-ghost btn-small" data-book-program="${p.name}">Book</button></div></article>`).join("")||"<p>No programs match.</p>";
  document.querySelectorAll("[data-try]").forEach(b=>b.onclick=()=>{ document.getElementById("join").scrollIntoView({behavior:"smooth"}); document.getElementById("j-goal").value="Improve fitness"; document.getElementById("join-msg").textContent=`Great choice — ${b.dataset.try} free trial selected. Fill the form below.`; });
  document.querySelectorAll("[data-book-program]").forEach(b=>b.onclick=()=>bookClass(b.dataset.bookProgram));
}
function renderTrainers(){ document.getElementById("trainer-list").innerHTML=TRAINERS.map(t=>`<article class="trainer"><div class="cover">${t.emoji}</div><h3>${t.name}</h3><p><strong>${t.role}</strong></p><p class="muted">${t.specialty}</p><p class="muted small">Experience: ${t.exp}</p><button class="btn btn-ghost btn-small" data-trainer="${t.name}">Book a session</button></article>`).join(""); document.querySelectorAll("[data-trainer]").forEach(b=>b.onclick=()=>{ document.getElementById("join").scrollIntoView({behavior:"smooth"}); document.getElementById("join-msg").textContent=`Trainer ${b.dataset.trainer} requested — mention it in your trial form.`; }); }
function renderPlans(){
  const period=yearly?" / year (20% off)":" / month";
  document.getElementById("plan-list").innerHTML=PLANS.map(p=>{ const price=yearly?Math.round(p.monthly*12*0.8):p.monthly; return `<article class="plan ${p.featured?"featured":""}"><span class="badge">${p.featured?"Most Popular":p.name+" Plan"}</span><h3>${p.name}</h3><p class="price">₹${price.toLocaleString("en-IN")}<span>${period}</span></p><ul>${p.features.map(f=>`<li>${f}</li>`).join("")}</ul><button class="btn ${p.featured?"btn-primary":"btn-ghost"} btn-small" data-plan="${p.name}">Choose ${p.name}</button></article>`; }).join("");
  document.querySelectorAll("[data-plan]").forEach(b=>b.onclick=()=>{ document.getElementById("j-plan").value=b.dataset.plan; document.getElementById("join").scrollIntoView({behavior:"smooth"}); document.getElementById("join-msg").textContent=`${b.dataset.plan} plan selected.`; });
}
function renderClasses(){
  document.getElementById("class-list").innerHTML=CLASSES.map((c,i)=>`<article class="class-item"><span class="badge">${c.time}</span><h3>${c.name}</h3><p class="muted">Coach: ${c.coach} • Spots left: ${c.spots-(bookings.filter(b=>b===c.name).length)}</p><button class="btn btn-primary btn-small" data-class="${c.name}">Book Spot</button></article>`).join("");
  document.querySelectorAll("[data-class]").forEach(b=>b.onclick=()=>bookClass(b.dataset.class));
}
function bookClass(name){ bookings.push(name); localStorage.setItem("forgefit-bookings",JSON.stringify(bookings)); document.getElementById("booking-msg").textContent=`Booked: ${name}. See you there! Total bookings: ${bookings.length}.`; renderClasses(); }
document.getElementById("search").addEventListener("input",renderPrograms);
document.getElementById("level-filter").addEventListener("change",renderPrograms);
document.getElementById("sort").addEventListener("change",renderPrograms);
document.getElementById("monthly-btn").addEventListener("click",()=>{ yearly=false; document.getElementById("monthly-btn").classList.add("active"); document.getElementById("yearly-btn").classList.remove("active"); renderPlans(); });
document.getElementById("yearly-btn").addEventListener("click",()=>{ yearly=true; document.getElementById("yearly-btn").classList.add("active"); document.getElementById("monthly-btn").classList.remove("active"); renderPlans(); });
document.getElementById("bmi-form").addEventListener("submit",e=>{ e.preventDefault(); const h=Number(document.getElementById("bmi-height").value)/100, w=Number(document.getElementById("bmi-weight").value); if(!h||!w){ return; } const bmi=w/(h*h); let cat=bmi<18.5?"Underweight":bmi<25?"Healthy":bmi<30?"Overweight":"Obese"; document.getElementById("bmi-result").textContent=`Your BMI is ${bmi.toFixed(1)} — ${cat}.`; });
document.getElementById("join-form").addEventListener("submit",e=>{ e.preventDefault(); const name=document.getElementById("j-name").value.trim(), contact=document.getElementById("j-contact").value.trim(); if(!name||!contact){ document.getElementById("join-msg").textContent="Please fill name and phone/email."; return; } const members=JSON.parse(localStorage.getItem("forgefit-members")||"[]"); members.push({name,contact,goal:document.getElementById("j-goal").value,plan:document.getElementById("j-plan").value,at:new Date().toISOString()}); localStorage.setItem("forgefit-members",JSON.stringify(members)); document.getElementById("join-msg").textContent=`Welcome, ${name}! Your free 7-day trial for the ${document.getElementById("j-plan").value} plan is claimed. We will contact you at ${contact}.`; e.target.reset(); });
document.getElementById("stats").innerHTML=`<div class="stat"><strong>2,400+</strong><span>happy members</span></div><div class="stat"><strong>40+</strong><span>weekly classes</span></div><div class="stat"><strong>4.9 ★</strong><span>member rating</span></div>`;
document.getElementById("year").textContent=new Date().getFullYear();
renderPrograms(); renderTrainers(); renderPlans(); renderClasses();
