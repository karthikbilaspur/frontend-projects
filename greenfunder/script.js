const KEY="greenfunder-projects-v1";
const SEED=[
{id:"1",title:"Rooftop Solar for 50 Homes",description:"Install rooftop solar panels for 50 low-income homes and cut their electricity bills by up to 70%.",goal:25000,raised:18250,category:"Solar",emoji:"☀️",created:Date.now()-86400000*2,updates:["Panels ordered","First 10 roofs installed"]},
{id:"2",title:"Mangrove Reforestation — 10,000 Trees",description:"Restore mangrove coastline that protects villages from storms and stores carbon.",goal:12000,raised:9400,category:"Reforestation",emoji:"🌳",created:Date.now()-86400000*5,updates:["Nursery ready","2,400 seedlings planted"]},
{id:"3",title:"Clean Water Wells for 3 Villages",description:"Drill and maintain safe drinking-water wells with community training.",goal:8000,raised:3200,category:"Clean Water",emoji:"💧",created:Date.now()-86400000*1,updates:["Survey complete"]},
{id:"4",title:"Community Recycling Hub",description:"A sorting + composting hub that diverts 20 tonnes of waste from landfill every month.",goal:15000,raised:12900,category:"Recycling",emoji:"♻️",created:Date.now()-86400000*9,updates:["Land secured","Volunteers onboard"]},
{id:"5",title:"Coral Reef Restoration",description:"Grow coral fragments in nurseries and replant them on damaged reefs.",goal:30000,raised:6800,category:"Ocean",emoji:"🪸",created:Date.now()-86400000*3,updates:["Nursery tanks set up"]},
{id:"6",title:"Solar Lanterns for Students",description:"500 solar lanterns so students can study safely after dark, without kerosene.",goal:5000,raised:4900,category:"Solar",emoji:"💡",created:Date.now()-86400000*12,updates:["300 lanterns delivered"]},
];
let projects=load(); let donatingId=null;
function load(){ try{ const v=JSON.parse(localStorage.getItem(KEY)); if(Array.isArray(v)&&v.length) return v; }catch(e){} return structuredClone(SEED); }
function save(){ localStorage.setItem(KEY,JSON.stringify(projects)); }
function money(n){ return "$"+Number(n).toLocaleString(); }
function pct(p){ return Math.min(100,Math.round(p.raised/p.goal*100)); }
function render(){
  const q=document.getElementById("search").value.toLowerCase();
  const cat=document.getElementById("category-filter").value;
  const sort=document.getElementById("sort").value;
  let list=projects.filter(p=>(cat==="all"||p.category===cat)&&((p.title+" "+p.description+" "+p.category).toLowerCase().includes(q)));
  if(sort==="raised") list.sort((a,b)=>b.raised-a.raised);
  else if(sort==="progress") list.sort((a,b)=>pct(b)-pct(a));
  else if(sort==="goal-low") list.sort((a,b)=>a.goal-b.goal);
  else list.sort((a,b)=>b.created-a.created);
  const totalRaised=projects.reduce((s,p)=>s+p.raised,0), backers=projects.reduce((s,p)=>s+(p.donations||0),0);
  document.getElementById("stats").innerHTML=`<div class="stat"><strong>${money(totalRaised)}</strong><span>raised in demo</span></div><div class="stat"><strong>${projects.length}</strong><span>projects</span></div><div class="stat"><strong>${backers||128}</strong><span>donations</span></div>`;
  document.getElementById("result-count").textContent=`${list.length} project(s) found`;
  document.getElementById("project-list").innerHTML=list.map(p=>`
  <article class="project"><div class="project-cover">${p.emoji}</div><div class="project-body">
  <span class="badge">${p.category}</span><h3>${escapeHtml(p.title)}</h3><p class="muted">${escapeHtml(p.description)}</p>
  <div class="progress"><i style="width:${pct(p)}%"></i></div>
  <div class="money"><span><strong>${money(p.raised)}</strong> raised</span><span>${pct(p)}% of ${money(p.goal)}</span></div>
  ${p.updates&&p.updates.length?`<p class="small muted">Latest: ${escapeHtml(p.updates[p.updates.length-1])}</p>`:""}
  <div class="project-actions"><button class="btn btn-primary btn-small" data-donate="${p.id}">Donate</button><button class="btn btn-ghost btn-small" style="color:#0a5c2e;background:#e6f6ec" data-details="${p.id}">Details</button></div>
  </div></article>`).join("")||`<p>No projects match. Try clearing search / filter.</p>`;
  document.querySelectorAll("[data-donate]").forEach(b=>b.onclick=()=>openDonate(b.dataset.donate));
  document.querySelectorAll("[data-details]").forEach(b=>b.onclick=()=>{ const p=projects.find(x=>x.id===b.dataset.details); alert(`${p.title}\n\nGoal: ${money(p.goal)}\nRaised: ${money(p.raised)} (${pct(p)}%)\nCategory: ${p.category}\n\nUpdates:\n- ${(p.updates||["No updates yet"]).join("\n- ")}`); });
}
function escapeHtml(s){ return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function openDonate(id){ donatingId=id; const p=projects.find(x=>x.id===id); document.getElementById("modal-project").textContent=p.title; document.getElementById("donate-amount").value=25; document.getElementById("donate-msg").textContent=""; document.getElementById("donate-modal").hidden=false; }
function closeDonate(){ document.getElementById("donate-modal").hidden=true; donatingId=null; }
document.getElementById("search").addEventListener("input",render);
document.getElementById("category-filter").addEventListener("change",render);
document.getElementById("sort").addEventListener("change",render);
document.getElementById("reset-demo").addEventListener("click",()=>{ projects=structuredClone(SEED); save(); render(); });
document.getElementById("modal-close").addEventListener("click",closeDonate);
document.getElementById("donate-modal").addEventListener("click",e=>{ if(e.target.id==="donate-modal") closeDonate(); });
document.querySelectorAll(".amounts button").forEach(b=>b.addEventListener("click",()=>{ document.getElementById("donate-amount").value=b.dataset.amt; document.querySelectorAll(".amounts button").forEach(x=>x.classList.remove("selected")); b.classList.add("selected"); }));
document.getElementById("confirm-donate").addEventListener("click",()=>{
  const amount=Number(document.getElementById("donate-amount").value);
  if(!donatingId||!amount||amount<=0){ document.getElementById("donate-msg").textContent="Enter an amount of $1 or more."; return; }
  const p=projects.find(x=>x.id===donatingId); p.raised+=amount; p.donations=(p.donations||0)+1;
  if(document.getElementById("donate-recurring").checked) p.updates.push(`New monthly backer: $${amount}/month`);
  save(); render(); document.getElementById("donate-msg").textContent=`Thank you! $${amount} added (demo — no payment taken).`; setTimeout(closeDonate,900);
});
document.getElementById("create-form").addEventListener("submit",e=>{
  e.preventDefault();
  const title=document.getElementById("f-title").value.trim(), desc=document.getElementById("f-desc").value.trim(), goal=Number(document.getElementById("f-goal").value), category=document.getElementById("f-category").value;
  if(!title||!desc||!goal||goal<=0){ document.getElementById("create-msg").textContent="Fill title, description and a goal over $0."; return; }
  const emoji={Solar:"☀️",Reforestation:"🌳","Clean Water":"💧",Recycling:"♻️",Ocean:"🪸"}[category]||"🌱";
  projects.unshift({id:String(Date.now()),title,description:desc,goal,raised:0,category,emoji,created:Date.now(),updates:["Project just created"]});
  save(); render(); e.target.reset(); document.getElementById("create-msg").textContent="Project created! Scroll up to see it.";
  document.getElementById("projects").scrollIntoView({behavior:"smooth"});
});
document.getElementById("demo-login").addEventListener("click",()=>{ localStorage.setItem("token","demo-token"); alert("Demo login: fake token saved as localStorage 'token' (like the original app)."); });
document.getElementById("year").textContent=new Date().getFullYear();
render();
