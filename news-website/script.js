const ARTICLES = [
{id:1,cat:"tech",title:"AI assistants now write, test and ship code in one loop",excerpt:"The new generation of coding agents plans, writes tests and fixes its own bugs — here is what changes for developers.",body:"Developers are moving from typing every line to reviewing what an agent proposes. The workflow that works best is: small task, clear acceptance criteria, automated tests, then human review. Teams that skip tests end up debugging agent output for longer than writing the code would have taken.",author:"Karthik",date:"2026-12-09",read:"4 min",img:"🤖",featured:true},
{id:2,cat:"world",title:"Bengaluru metro opens two new lines, commute times drop",excerpt:"The new corridors connect the tech belt to the airport road, cutting peak-hour travel by up to 40 minutes.",body:"Commuters reported faster trips on day one, though last-mile connectivity remains the weak link. Auto and bus feeder services are expected to expand over the next month.",author:"Ananya",date:"2026-12-08",read:"3 min",img:"🚇"},
{id:3,cat:"sports",title:"India clinch thriller in final over to take series 3-2",excerpt:"A 19-year-old debutant held his nerve with 12 needed off the last over.",body:"The series was billed as a rebuilding tour. It ended with a new core emerging — fearless batting, sharp fielding and a calm finish under pressure.",author:"Rohan",date:"2026-12-08",read:"3 min",img:"🏏"},
{id:4,cat:"business",title:"Indian startups raise more in November as AI deals dominate",excerpt:"AI, fintech and climate deals made up most of the month's funding.",body:"Investors are favouring revenue over growth-at-all-costs. Founders who can show retention and unit economics are closing rounds faster.",author:"Meera",date:"2026-12-07",read:"5 min",img:"📈"},
{id:5,cat:"science",title:"New battery chemistry charges in 10 minutes and lasts longer",excerpt:"Researchers say the prototype survived 1,000 cycles with minimal degradation.",body:"The breakthrough is in the anode coating, which prevents the cracking that normally kills fast-charging cells. Commercial use is still years away.",author:"Arjun",date:"2026-12-07",read:"4 min",img:"🔋"},
{id:6,cat:"tech",title:"Browsers add built-in AI summaries — should you trust them?",excerpt:"Summaries are fast but can invent details. Here is a 30-second check that catches most errors.",body:"Read the summary, then check one number, one name and one date against the source. If any of them is wrong, do not trust the rest.",author:"Karthik",date:"2026-12-06",read:"3 min",img:"🌐"},
{id:7,cat:"sports",title:"Marathon record falls in Bengaluru's cool December morning",excerpt:"Perfect weather and a flat course produced the fastest time in the event's history.",body:"More than 20,000 runners took part across categories, from elite athletes to first-time 5K finishers.",author:"Rohan",date:"2026-12-06",read:"2 min",img:"🏃"},
{id:8,cat:"world",title:"Cities turn rooftops into farms to beat heat and food prices",excerpt:"Rooftop gardens are cutting building temperatures and supplying fresh greens locally.",body:"The model works best when housing societies share water, compost and labour. Individual plots often fail in the first summer.",author:"Ananya",date:"2026-12-05",read:"4 min",img:"🌱"},
{id:9,cat:"business",title:"Small shops go digital: UPI + WhatsApp is the new storefront",excerpt:"Kirana stores are taking orders on WhatsApp and delivering in under an hour.",body:"The stores winning are not the cheapest — they are the fastest to reply and the most consistent on delivery.",author:"Meera",date:"2026-12-05",read:"3 min",img:"🛒"},
{id:10,cat:"science",title:"Sleep scientists: the 90-minute rule matters more than 8 hours",excerpt:"Waking mid-cycle leaves you groggy even after a long night.",body:"Aim for whole 90-minute cycles, keep wake time fixed, and get daylight within an hour of waking.",author:"Arjun",date:"2026-12-04",read:"4 min",img:"😴"},
{id:11,cat:"tech",title:"Open-source models catch up on small, useful tasks",excerpt:"For summarising, extracting and classifying, smaller models are now good enough — and far cheaper.",body:"The shift is from one giant model to many small, specialised ones routed by task.",author:"Karthik",date:"2026-12-04",read:"3 min",img:"🧠"},
{id:12,cat:"world",title:"Monsoon retreat brings clear skies to Karnataka",excerpt:"Dry, pleasant weather is expected for the next week across the state.",body:"Mornings will stay cool. Carry water if you are out midday — afternoons are still warm.",author:"Ananya",date:"2026-12-03",read:"2 min",img:"☀️"}
];
let cat = "all", query = "", showBookmarks = false;
let bookmarks = [];
try { bookmarks = JSON.parse(localStorage.getItem("newsBookmarks") || "[]"); } catch(e) { bookmarks = []; }
const grid = document.getElementById("grid"), hero = document.getElementById("hero"), meta = document.getElementById("resultMeta"), bmCount = document.getElementById("bmCount");
function saveBm(){ localStorage.setItem("newsBookmarks", JSON.stringify(bookmarks)); bmCount.textContent = bookmarks.length; }
function card(a){
  const saved = bookmarks.includes(a.id);
  return `<article class="card"><div class="thumb">${a.img}</div><div class="card-body"><span class="tag">${a.cat}</span><h3>${a.title}</h3><p>${a.excerpt}</p><p class="by">${a.author} • ${a.date} • ${a.read} read</p><div class="row"><button data-read="${a.id}">Read</button><button data-bm="${a.id}">${saved ? "★ Saved" : "☆ Save"}</button></div></div></article>`;
}
function render(){
  let list = ARTICLES.filter(a => (cat === "all" || a.cat === cat) && (a.title + " " + a.excerpt + " " + a.body).toLowerCase().includes(query));
  if (showBookmarks) list = list.filter(a => bookmarks.includes(a.id));
  const feat = (!showBookmarks && cat === "all" && !query) ? ARTICLES.find(a => a.featured) : null;
  hero.innerHTML = feat ? `<div class="hero-thumb">${feat.img}</div><div><span class="tag">Featured • ${feat.cat}</span><h2>${feat.title}</h2><p>${feat.excerpt}</p><button data-read="${feat.id}">Read featured</button></div>` : "";
  grid.innerHTML = list.map(card).join("");
  document.getElementById("empty").hidden = list.length > 0;
  meta.textContent = showBookmarks ? `Bookmarks: ${list.length} article(s)` : `${list.length} article(s)` + (cat !== "all" ? ` in ${cat}` : "") + (query ? ` for "${query}"` : "");
}
document.addEventListener("click", (e) => {
  const r = e.target.closest("[data-read]"); const b = e.target.closest("[data-bm]");
  if (r) { const a = ARTICLES.find(x => x.id === Number(r.dataset.read)); document.getElementById("articleBody").innerHTML = `<span class="tag">${a.cat}</span><h2>${a.title}</h2><p class="by">${a.author} • ${a.date} • ${a.read} read</p><div class="big">${a.img}</div><p>${a.body}</p><p>${a.excerpt}</p>`; document.getElementById("articleDialog").showModal(); }
  if (b) { const id = Number(b.dataset.bm); bookmarks = bookmarks.includes(id) ? bookmarks.filter(x => x !== id) : [...bookmarks, id]; saveBm(); render(); }
});
document.getElementById("cats").addEventListener("click", (e) => {
  const btn = e.target.closest("button"); if (!btn) return;
  cat = btn.dataset.cat; showBookmarks = false;
  document.querySelectorAll("#cats button").forEach(x => x.classList.toggle("active", x === btn));
  render();
});
document.getElementById("search").addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); render(); });
document.getElementById("bookmarksBtn").addEventListener("click", () => { showBookmarks = !showBookmarks; render(); });
document.getElementById("theme").addEventListener("click", (e) => { document.body.classList.toggle("dark"); e.target.textContent = document.body.classList.contains("dark") ? "Light" : "Dark"; });
document.getElementById("closeDialog").addEventListener("click", () => document.getElementById("articleDialog").close());
saveBm(); render();
