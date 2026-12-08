/** @jsxRuntime classic */
/** @jsx React.createElement */
// React is supplied by the host application, so this file must not resolve
// a local React package or its jsx-runtime module.
declare namespace React {
  interface FormEvent<T = Element> { preventDefault(): void; target: T }
  interface ChangeEvent<T = Element> { target: T }
}
declare const React: {
  createElement(type: any, props: any, ...children: any[]): any;
  useState<T>(initial: T | (() => T)): [T, (value: T | ((previous: T) => T)) => void];
  useEffect(effect: () => void | (() => void), dependencies?: any[]): void;
};
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elementName: string]: any;
    }
  }
}
const { useEffect, useState } = React;

// Lightweight local icon components keep this page working when lucide-react
// is not installed. They accept the same commonly-used props as the icons
// previously imported from that package.
type IconProps = { size?: number | string; className?: string; style?: Record<string, string> };
function Icon({ size = 24, className }: IconProps) {
  return React.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className,
      "aria-hidden": "true",
    },
    React.createElement("path", { d: "M12 22V8" }),
    React.createElement("path", { d: "M5 12c4 0 7-3 7-7 0 4 3 7 7 7" }),
    React.createElement("path", { d: "M5 12c0 5 3 8 7 10 4-2 7-5 7-10" })
  );
}
const Leaf = Icon;
const Calculator = Icon;
const Droplets = Icon;
const Share2 = Icon;
const Trophy = Icon;
const MapPin = Icon;
const Sprout = Icon;
const Sun = Icon;
const Moon = Icon;
const X = Icon;
const Heart = Icon;
const MessageSquare = Icon;
const Check = Icon;
const ArrowRight = Icon;
const Award = Icon;
const Users = Icon;
const Cloud = Icon;

type TreeVal = { name:string; species:string; location:string; dedication:string; price:number; co2:number; growth:number; ndvi:number; createdLabel:string };
type TreeRec = { id:string; value:TreeVal };
type PostVal = { name:string; message:string; createdLabel:string };
type PostRec = { id:string; value:PostVal };

const SPECIES = [
  { name:"Mango", price:499, co2:21, note:"Fruit • Shade • Long-lived" },
  { name:"Neem", price:399, co2:19, note:"Medicinal • Air-purifying" },
  { name:"Teak", price:599, co2:24, note:"Timber • Deep-rooted" },
  { name:"Banyan", price:699, co2:28, note:"Canopy • Wildlife shelter" },
  { name:"Peepal", price:449, co2:22, note:"Oxygen • Sacred grove" },
];
const LOCATIONS = ["India — Tamil Nadu","India — Karnataka","India — Maharashtra","Africa — Kenya","Africa — Ghana","South America — Brazil","South America — Peru"];
const PROJECTS = [
  { title:"Mango Grove Restoration", region:"India", location:"Tamil Nadu, India", species:"Mango", progress:78, trees:1240, goal:1600, desc:"Restoring orchard edges and village commons with fruit trees that feed families and shade the soil." },
  { title:"Neem Green Belt", region:"India", location:"Karnataka, India", species:"Neem", progress:64, trees:960, goal:1500, desc:"A living windbreak around farms and schools, planted with hardy neem that needs little water once settled." },
  { title:"Baobab Heritage Groves", region:"Africa", location:"Kenya, Africa", species:"Baobab", progress:52, trees:620, goal:1200, desc:"Protecting and replanting ancient baobab lines, with local stewards caring for every young tree." },
  { title:"Acacia Savanna Renewal", region:"Africa", location:"Ghana, Africa", species:"Acacia", progress:71, trees:890, goal:1250, desc:"Rebuilding savanna cover to hold soil, shelter wildlife and restore grazing land." },
  { title:"Teak Forest Corridor", region:"South America", location:"Brazil, South America", species:"Teak", progress:46, trees:540, goal:1180, desc:"Connecting forest patches so wildlife can move and native trees can return on their own." },
  { title:"Rainforest Canopy Project", region:"South America", location:"Peru, South America", species:"Mixed Rainforest", progress:83, trees:1480, goal:1780, desc:"Layered native planting that rebuilds canopy, protects rivers and supports forest communities." },
];
const LEADERS = [
  { name:"Ananya", trees:42, place:"Tamil Nadu" }, { name:"Rohan", trees:36, place:"Karnataka" }, { name:"Meera", trees:31, place:"Maharashtra" }, { name:"Arjun", trees:27, place:"Kenya" }, { name:"Sana", trees:24, place:"Peru" },
];
const FACTS = [
  { t:"One mature tree can absorb about 21 kg of CO₂ in a year.", s:"That is why small, steady planting adds up." },
  { t:"Trees cool the ground beneath them by shade and transpiration.", s:"A leafy street can feel noticeably cooler on a hot day." },
  { t:"Roots hold soil, slow runoff and protect water sources.", s:"Planting near slopes and rivers protects the land below." },
  { t:"A single large tree can support birds, insects and small mammals.", s:"Native species create the most habitat." },
];

async function api(action:string, args:any){
  const res = await fetch("actions", { method:"POST", headers:{ "content-type":"application/json" }, body: JSON.stringify({ action, args }) });
  const j = await res.json().catch(()=>({}));
  if(!res.ok || j.error) throw new Error(j.error || `Request failed (${res.status})`);
  return j;
}
function uid(prefix:string){ return `${prefix}-${Math.random().toString(36).slice(2,8).toUpperCase()}`; }
function todayLabel(){ return new Date().toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"}); }

export default function App(){
  const [dark,setDark]=useState(false);
  const [trees,setTrees]=useState<TreeRec[]>([]);
  const [posts,setPosts]=useState<PostRec[]>([]);
  const [loading,setLoading]=useState(true);
  const [loadError,setLoadError]=useState<string|null>(null);
  const [busy,setBusy]=useState(false);
  const [toast,setToast]=useState<string|null>(null);
  const [cert,setCert]=useState<TreeRec|null>(null);
  const [menu,setMenu]=useState(false);
  const [filter,setFilter]=useState("All");
  const [factIdx,setFactIdx]=useState(0);

  // adopt form
  const [name,setName]=useState(""); const [species,setSpecies]=useState("Mango"); const [location,setLocation]=useState(LOCATIONS[0]); const [dedication,setDedication]=useState("");
  const [formError,setFormError]=useState<string|null>(null);
  // calculator
  const [km,setKm]=useState(120); const [kwh,setKwh]=useState(180);
  // donate
  const [amount,setAmount]=useState<number>(500); const [custom,setCustom]=useState(""); const [donated,setDonated]=useState(0); const [donor,setDonor]=useState("");
  // community
  const [postName,setPostName]=useState(""); const [postMsg,setPostMsg]=useState(""); const [postError,setPostError]=useState<string|null>(null);

  const showToast=(m:string)=>{ setToast(m); window.setTimeout(()=>setToast(null),3600); };

  async function reloadRecords(){
    const [t,p]=await Promise.all([api("records.list",{collection:"trees"}), api("records.list",{collection:"posts"})]);
    setTrees((t.records||[]).slice().reverse()); setPosts((p.records||[]).slice().reverse());
  }
  useEffect(()=>{ (async()=>{ try{ await reloadRecords(); }catch(e){ setLoadError("Saved trees and posts could not be loaded. You can still explore the page and try again."); } finally{ setLoading(false); } })(); },[]);

  const speciesInfo = SPECIES.find(s=>s.name===species)!;
  const calcKg = Math.round(km*0.12 + kwh*0.82);
  const calcTrees = Math.max(1, Math.ceil(calcKg/21));
  const donatedTrees = Math.floor(donated/500);
  const totalTrees = 12480 + trees.length + donatedTrees;
  const progress = Math.min(100, Math.round(totalTrees/15000*100));
  const filtered = filter==="All" ? PROJECTS : PROJECTS.filter(p=>p.region===filter);
  const myCount = trees.length;
  const userTotal = trees.reduce((a:number,t:TreeRec)=>a+t.value.co2,0);

  async function adopt(e:React.FormEvent){
    e.preventDefault(); setFormError(null);
    if(!name.trim()){ setFormError("Please enter your name to adopt a tree."); return; }
    if(!dedication.trim()){ setDedication("Planted with hope for a greener tomorrow."); }
    setBusy(true);
    const value:TreeVal={ name:name.trim(), species, location, dedication: dedication.trim() || "Planted with hope for a greener tomorrow.", price:speciesInfo.price, co2:speciesInfo.co2, growth: Math.floor(Math.random()*18)+12, ndvi: Math.round((0.2+Math.random()*0.7)*100)/100, createdLabel: todayLabel() };
    try{
      const created = await api("records.create",{collection:"trees", value, idempotency_key: `tree-${Date.now()}-${Math.random().toString(36).slice(2,8)}`});
      const rec={id:created.id, value:created.value||value};
      setTrees((prev:TreeRec[])=>[rec,...prev]); setCert(rec); setName(""); setDedication("");
      showToast(`Your ${species} tree is adopted — certificate ready.`);
    }catch(err){ setFormError(err instanceof Error?err.message:String(err)); }
    setBusy(false);
  }

  async function water(id:string, rec:TreeRec){
    if(rec.value.growth>=100) return;
    const next={...rec.value, growth:Math.min(100, rec.value.growth+6), ndvi: Math.min(0.9, Math.round((rec.value.ndvi+0.03)*100)/100)};
    try{ await api("records.replace",{collection:"trees", id, value:next}); setTrees((prev:TreeRec[])=>prev.map((t:TreeRec)=>t.id===id?{...t,value:next}:t)); showToast("Watered — your tree is growing."); }
    catch(err){ showToast("Could not save watering. Please try again."); }
  }
  async function removeTree(id:string){
    try{ await api("records.delete",{collection:"trees", id}); setTrees((prev:TreeRec[])=>prev.filter((t:TreeRec)=>t.id!==id)); showToast("Tree removed from My Trees."); }catch{ showToast("Could not remove that tree."); }
  }
  function shareTree(t:TreeRec){
    const text=`I just adopted a ${t.value.species} tree with GreenEarth! ${t.value.dedication} — ${t.value.location}. Join me and plant one too.`;
    const ta=document.createElement("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); showToast("Share text copied — paste it anywhere."); }catch{ showToast(text); }
    document.body.removeChild(ta);
  }
  async function addPost(e:React.FormEvent){
    e.preventDefault(); setPostError(null);
    if(!postName.trim() || !postMsg.trim()){ setPostError("Please add your name and a message."); return; }
    setBusy(true);
    const value:PostVal={name:postName.trim(), message:postMsg.trim(), createdLabel:todayLabel()};
    try{ const c=await api("records.create",{collection:"posts", value, idempotency_key:`post-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}); setPosts((prev:PostRec[])=>[{id:c.id,value:c.value||value},...prev]); setPostName(""); setPostMsg(""); showToast("Your post is live in the community."); }
    catch(err){ setPostError(err instanceof Error?err.message:String(err)); }
    setBusy(false);
  }
  function donateNow(){
    const val = custom.trim() ? Number(custom) : amount;
    if(!val || val<10){ showToast("Choose at least ₹10 to donate."); return; }
    setDonated((d: number)=>d+val); setCustom(""); showToast(`Thank you${donor.trim()?`, ${donor.trim()}`:""} — ₹${val.toLocaleString("en-IN")} received. It plants about ${Math.max(1,Math.floor(val/500))} tree${Math.floor(val/500)===1?"":"s"}.`);
  }
  function projectDonate(price:number, region:string){
    setAmount(price); setCustom(""); document.getElementById("donate")?.scrollIntoView({behavior:"smooth"});
    showToast(`${region} project selected — donation amount set.`);
  }
  const nav=[["Home","home"],["Adopt","adopt"],["Donate","donate"],["Projects","projects"],["Impact","impact"],["About","about"]];

  return (
    <div data-safe-area-inset-root data-theme={dark?"dark":"light"} style={{boxSizing:"border-box",paddingTop:"var(--safe-area-inset-top)",minHeight:"100dvh",background:"var(--bg)",color:"var(--ink)"}} className="overflow-x-clip">
      <header data-safe-area-sticky-top className="sticky z-40 backdrop-blur border-b" style={{top:"var(--safe-area-inset-top)",background:"color-mix(in srgb, var(--bg) 88%, transparent)",borderColor:"var(--line)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <a href="#home" className="flex items-center gap-2.5 min-w-0"><span className="w-10 h-10 rounded-2xl grid place-items-center text-white shrink-0" style={{background:"var(--green)"}}><Leaf size={22}/></span><span className="leading-none"><span className="font-display block text-[22px] font-black tracking-tight">GreenEarth</span><span className="text-[11px] font-bold tracking-[.18em] uppercase" style={{color:"var(--muted)"}}>Plant • Grow • Protect</span></span></a>
          <nav className="hidden lg:flex items-center gap-1">{nav.map(([label,id])=><a key={id} href={`#${id}`} className="px-3 py-2 rounded-full text-sm font-bold hover:bg-[var(--surface2)]">{label}</a>)}</nav>
          <div className="flex items-center gap-2">
            <a href="#my-trees" className="hidden sm:flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold" style={{background:"var(--lime)"}}><Sprout size={17}/> My Trees <b className="min-w-[22px] h-[22px] px-1 grid place-items-center rounded-full bg-white text-black text-xs">{myCount}</b></a>
            <button onClick={()=>setDark(v=>!v)} aria-label="Switch colour theme" className="w-10 h-10 grid place-items-center rounded-full border" style={{borderColor:"var(--line)"}}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
            <a href="#adopt" className="hidden md:inline-flex btn-primary !py-2.5 !px-4 text-sm">Adopt a Tree</a>
            <button onClick={()=>setMenu(v=>!v)} className="lg:hidden btn-ghost !py-2">Menu</button>
          </div>
        </div>
        {menu && <div className="lg:hidden px-4 pb-4 flex flex-wrap gap-2">{nav.map(([l,id])=><a key={id} onClick={()=>setMenu(false)} href={`#${id}`} className="chip">{l}</a>)}<a href="#my-trees" onClick={()=>setMenu(false)} className="chip">My Trees · {myCount}</a></div>}
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12">
          <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-5 items-stretch">
            <div className="card p-6 sm:p-9 overflow-hidden relative">
              <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full opacity-20" style={{background:"var(--emerald)"}} />
              <span className="inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase px-3 py-1.5 rounded-full" style={{background:"var(--lime)"}}><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"/> Level 3 Pro · Community Forest</span>
              <h1 className="font-display font-black leading-[.92] mt-5" style={{fontSize:"clamp(44px,7vw,84px)"}}>Plant Trees.<br/><span style={{color:"var(--green)"}}>Save Planet.</span></h1>
              <p className="mt-5 text-base sm:text-lg max-w-xl leading-relaxed" style={{color:"var(--muted)"}}>Adopt a real tree, watch it grow, and see the carbon it captures. Every adoption is saved to your forest, with a certificate and a story worth sharing.</p>
              <div className="mt-6 flex flex-wrap gap-3"><a href="#adopt" className="btn-primary inline-flex items-center gap-2">Adopt a Tree <ArrowRight size={18}/></a><a href="#projects" className="btn-ghost">Explore Projects</a></div>
              <div className="grid grid-cols-3 gap-3 mt-8">
                {[[totalTrees.toLocaleString("en-IN"),"Trees planted"],[`${262+Math.round(userTotal/10)}t`,"CO₂ captured / yr"],[`${(3214+myCount).toLocaleString("en-IN")}`,"Supporters"]].map(([v,l])=><div key={l} className="rounded-2xl p-3 sm:p-4" style={{background:"var(--surface2)"}}><div className="font-display font-black text-xl sm:text-3xl">{v}</div><div className="text-[11px] sm:text-xs font-bold mt-1" style={{color:"var(--muted)"}}>{l}</div></div>)}
              </div>
              <p className="text-xs mt-4" style={{color:"var(--muted)"}}>Meta · Title: GreenEarth — Plant Trees, Save Planet · Description: Adopt trees, track growth and support planting projects. · Author: KarthikCodingSolutions</p>
            </div>

            <div className="card p-6 sm:p-7" id="calculator">
              <div className="flex items-center gap-2"><Calculator size={20} style={{color:"var(--green)"}}/><h2 className="font-display text-2xl font-bold">CO₂ Calculator</h2></div>
              <p className="text-sm mt-1" style={{color:"var(--muted)"}}>Estimate your footprint, then plant enough trees to balance it.</p>
              <label className="block mt-6 text-sm font-bold">Monthly travel <span className="float-right">{km} km</span></label>
              <input className="w-full accent-emerald-600 mt-2" type="range" min={0} max={2000} step={10} value={km} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setKm(Number(e.target.value))} />
              <label className="block mt-4 text-sm font-bold">Monthly electricity <span className="float-right">{kwh} kWh</span></label>
              <input className="w-full accent-emerald-600 mt-2" type="range" min={0} max={800} step={10} value={kwh} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setKwh(Number(e.target.value))} />
              <div className="rounded-2xl p-4 mt-6 text-center" style={{background:"var(--lime)"}}><div className="text-xs font-black uppercase tracking-widest">Trees needed per year</div><div className="font-display text-5xl font-black my-1">{calcTrees}</div><div className="text-sm font-bold">≈ {calcKg} kg CO₂ / month · {calcKg*12} kg / year</div></div>
              <a href="#adopt" className="btn-primary w-full block text-center mt-4">Plant {calcTrees} Tree{calcTrees===1?"":"s"}</a>
              <p className="text-xs text-center mt-3" style={{color:"var(--muted)"}}>Estimate only · 1 tree ≈ 21 kg CO₂ per year · Travel 0.12 kg/km · Power 0.82 kg/kWh</p>
            </div>
          </div>
        </section>

        {/* ADOPT + MY TREES */}
        <section id="adopt" className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
          <div className="grid lg:grid-cols-2 gap-5">
            <form onSubmit={adopt} className="card p-6 sm:p-8">
              <span className="text-xs font-black tracking-widest uppercase" style={{color:"var(--green)"}}>Adopt a Tree</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">Give a tree a name, a home and a future.</h2>
              <p className="text-sm mt-2" style={{color:"var(--muted)"}}>No page reload. Your adoption is saved and appears in My Adopted Trees.</p>
              <label className="block mt-6 text-sm font-bold" htmlFor="your-name">Your Name</label>
              <input id="your-name" className="input mt-1.5" value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setName(e.target.value)} placeholder="e.g. Aarav Sharma" />
              <label className="block mt-4 text-sm font-bold" htmlFor="species">Tree Species</label>
              <select id="species" className="input mt-1.5" value={species} onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setSpecies(e.target.value)}>{SPECIES.map(s=><option key={s.name}>{s.name} — ₹{s.price} · {s.co2} kg CO₂/yr</option>)}</select>
              <div className="rounded-xl p-3 mt-2 text-sm flex justify-between gap-2" style={{background:"var(--surface2)"}}><span>{speciesInfo.note}</span><b>₹{speciesInfo.price} · {speciesInfo.co2} kg CO₂/yr</b></div>
              <label className="block mt-4 text-sm font-bold" htmlFor="location">Tree Location</label>
              <select id="location" className="input mt-1.5" value={location} onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setLocation(e.target.value)}>{LOCATIONS.map(l=><option key={l}>{l}</option>)}</select>
              <label className="block mt-4 text-sm font-bold" htmlFor="dedication">Dedication message</label>
              <textarea id="dedication" className="input mt-1.5 min-h-[88px]" value={dedication} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>)=>setDedication(e.target.value)} placeholder="For the future we want to grow…" />
              {formError && <p className="text-sm font-bold text-red-600 mt-3">{formError}</p>}
              <button disabled={busy} className="btn-primary w-full mt-5 disabled:opacity-60">{busy?"Saving your tree…":`Adopt ${species} · ₹${speciesInfo.price}`}</button>
              <p className="text-xs text-center mt-3" style={{color:"var(--muted)"}}>You get an ID, simulated growth and a certificate after adoption.</p>
            </form>

            <div id="my-trees" className="card p-6 sm:p-8">
              <div className="flex items-start justify-between gap-3"><div><h2 className="font-display text-3xl font-bold">My Adopted Trees</h2><p className="text-sm mt-1" style={{color:"var(--muted)"}}>{myCount} tree{myCount===1?"":"s"} · {userTotal} kg CO₂ / year</p></div><span className="text-xs font-black px-3 py-1.5 rounded-full" style={{background:"var(--lime)"}}>YOUR FOREST</span></div>
              {loading && <p className="mt-6 text-sm">Loading your saved trees…</p>}
              {loadError && <p className="mt-4 text-sm font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3">{loadError}</p>}
              {!loading && trees.length===0 && <p className="mt-6 text-sm rounded-xl p-4" style={{background:"var(--surface2)"}}>No trees yet. Adopt your first tree and it will grow here.</p>}
              <div className="mt-5 space-y-3 max-h-[560px] overflow-y-auto pr-1">
                {trees.map(t=>{
                  const health = t.value.ndvi>0.5?"Healthy":t.value.ndvi>0.2?"Growing":"Needs care";
                  return <article key={t.id} className="rounded-2xl border p-4" style={{borderColor:"var(--line)"}}>
                    <div className="flex justify-between gap-3"><div><div className="flex items-center gap-2"><span className="text-2xl">{t.value.species==="Mango"?"🥭":t.value.species==="Neem"?"🌿":t.value.species==="Teak"?"🌳":t.value.species==="Banyan"?"🌲":"🍃"}</span><h3 className="font-bold">{t.value.species} Tree</h3><span className="text-xs font-black px-2 py-1 rounded-full" style={{background:"var(--lime)"}}>{health}</span></div><p className="text-xs mt-1" style={{color:"var(--muted)"}}>{t.id} · {t.value.createdLabel} · {t.value.location}</p></div><button onClick={()=>removeTree(t.id)} className="text-xs font-bold" style={{color:"var(--muted)"}}>Remove</button></div>
                    <p className="text-sm mt-2 italic [overflow-wrap:anywhere]">“{t.value.dedication}” <span className="not-italic font-bold">— {t.value.name}</span></p>
                    <div className="flex justify-between text-xs font-bold mt-3"><span>Growth {t.value.growth}%</span><span>NDVI {t.value.ndvi.toFixed(2)} · {t.value.co2} kg CO₂/yr</span></div>
                    <div className="progress mt-1.5"><div style={{width:`${t.value.growth}%`}}/></div>
                    <div className="flex gap-2 mt-3"><button onClick={()=>water(t.id,t)} className="btn-ghost flex-1 inline-flex justify-center items-center gap-1.5 !py-2 text-sm"><Droplets size={16}/> Water +6%</button><button onClick={()=>shareTree(t)} className="btn-ghost flex-1 inline-flex justify-center items-center gap-1.5 !py-2 text-sm"><Share2 size={16}/> Share</button><button onClick={()=>setCert(t)} className="btn-ghost flex-1 !py-2 text-sm">Certificate</button></div>
                  </article>
                })}
              </div>
            </div>
          </div>
        </section>

        {/* DONATE */}
        <section id="donate" className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
          <div className="card p-6 sm:p-9 grid lg:grid-cols-[1fr_1.1fr] gap-7">
            <div><span className="text-xs font-black tracking-widest uppercase" style={{color:"var(--green)"}}>Donate</span><h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">One gift. Many roots.</h2><p className="mt-3 leading-relaxed" style={{color:"var(--muted)"}}>Donations in this demo are simulated — no payment is processed. Your gift still moves the community goal forward on this page.</p>
              <div className="mt-6"><div className="flex justify-between text-sm font-bold"><span>{totalTrees.toLocaleString("en-IN")} trees</span><span>Goal 15,000 · {progress}%</span></div><div className="progress mt-2"><div style={{width:`${progress}%`}}/></div><p className="text-sm mt-2" style={{color:"var(--muted)"}}>83% was our starting point. {donated>0 && <b style={{color:"var(--ink)"}}>You added {donatedTrees} trees with ₹{donated.toLocaleString("en-IN")}.</b>}</p></div>
              <div className="flex items-center gap-3 mt-6 rounded-2xl p-4" style={{background:"var(--surface2)"}}><Heart className="text-emerald-600 shrink-0"/><p className="text-sm font-bold">₹500 plants about one tree, including care for its first year.</p></div>
            </div>
            <div>
              <p className="text-sm font-bold">Choose an amount</p>
              <div className="grid grid-cols-4 gap-2 mt-2">{[100,500,1000,5000].map(v=><button key={v} onClick={()=>{setAmount(v);setCustom("");}} className={`rounded-xl py-3 font-black border ${(!custom && amount===v)?"text-white":""}`} style={(!custom && amount===v)?{background:"var(--green)",borderColor:"var(--green)"}:{borderColor:"var(--line)",background:"var(--surface)"}}>₹{v}</button>)}</div>
              <label className="block mt-4 text-sm font-bold" htmlFor="custom">Custom amount (₹)</label>
              <input id="custom" className="input mt-1.5" inputMode="numeric" value={custom} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setCustom(e.target.value.replace(/[^0-9]/g,""))} placeholder="e.g. 750" />
              <label className="block mt-4 text-sm font-bold" htmlFor="donor">Your name (optional)</label>
              <input id="donor" className="input mt-1.5" value={donor} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setDonor(e.target.value)} placeholder="For the thank-you note" />
              <button onClick={donateNow} className="btn-primary w-full mt-5">Donate ₹{(custom?Number(custom)||0:amount).toLocaleString("en-IN")}</button>
              <p className="text-xs text-center mt-3" style={{color:"var(--muted)"}}>Simulated donation — no card or payment details are collected.</p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><span className="text-xs font-black tracking-widest uppercase" style={{color:"var(--green)"}}>Projects</span><h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">Where the forest is growing</h2></div><div className="flex flex-wrap gap-2">{["All","India","Africa","South America"].map(f=><button key={f} onClick={()=>setFilter(f)} className={`chip ${filter===f?"active":""}`}>{f}</button>)}</div></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {filtered.map(p=><article key={p.title} className="card overflow-hidden flex flex-col"><div className="h-28 p-5 flex flex-col justify-between text-white" style={{background: p.region==="India"?"linear-gradient(135deg,#166534,#65a30d)":p.region==="Africa"?"linear-gradient(135deg,#92400e,#d97706)":"linear-gradient(135deg,#065f46,#0d9488)"}}><span className="text-xs font-black tracking-widest uppercase bg-black/25 self-start px-2.5 py-1 rounded-full">{p.region}</span><span className="font-display text-2xl font-bold">{p.species}</span></div><div className="p-5 flex flex-col flex-1"><h3 className="font-bold text-lg leading-snug">{p.title}</h3><p className="text-sm mt-1 flex items-center gap-1" style={{color:"var(--muted)"}}><MapPin size={14}/>{p.location}</p><p className="text-sm mt-3 leading-relaxed" style={{color:"var(--muted)"}}>{p.desc}</p><div className="mt-auto pt-4"><div className="flex justify-between text-xs font-bold"><span>{p.trees.toLocaleString()} trees</span><span>{p.progress}%</span></div><div className="progress mt-1.5"><div style={{width:`${p.progress}%`}}/></div><button onClick={()=>projectDonate(500,p.region)} className="btn-primary w-full mt-4 !py-2.5 text-sm">Donate to this project</button></div></div></article>)}
          </div>
        </section>

        {/* IMPACT */}
        <section id="impact" className="max-w-7xl mx-auto px-4 sm:px-6 pt-12">
          <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-5">
            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-2"><Trophy size={22} style={{color:"var(--gold)"}}/><h2 className="font-display text-3xl font-bold">Leaderboard</h2></div><p className="text-sm mt-1" style={{color:"var(--muted)"}}>Top planters plus your saved trees.</p>
              <div className="mt-5 space-y-2">{LEADERS.map((l,i)=><div key={l.name} className="flex items-center gap-3 rounded-xl p-3" style={{background:i===0?"var(--lime)":"var(--surface2)"}}><span className="font-display font-black w-7 text-center">{i+1}</span><span className="w-9 h-9 rounded-full grid place-items-center font-black text-white" style={{background:"var(--green)"}}>{l.name[0]}</span><div className="flex-1 min-w-0"><b className="block truncate">{l.name}</b><span className="text-xs" style={{color:"var(--muted)"}}>{l.place}</span></div><b>{l.trees} trees</b></div>)}
              {myCount>0 && <div className="flex items-center gap-3 rounded-xl p-3 border-2 border-dashed" style={{borderColor:"var(--emerald)"}}><Award size={20} style={{color:"var(--green)"}}/><div className="flex-1"><b>You</b><span className="text-xs block" style={{color:"var(--muted)"}}>Your saved forest</span></div><b>{myCount} tree{myCount===1?"":"s"}</b></div>}
              </div>
              <div className="rounded-2xl p-4 mt-5 flex gap-3" style={{background:"var(--surface2)"}}><Cloud size={20} className="shrink-0"/><p className="text-sm"><b>Did you know?</b> {FACTS[factIdx].t} {FACTS[factIdx].s}</p></div>
              <button onClick={()=>setFactIdx((factIdx+1)%FACTS.length)} className="btn-ghost mt-3 text-sm">Next fact →</button>
            </div>

            <div className="card p-6 sm:p-8">
              <div className="flex items-center gap-2"><MessageSquare size={20} style={{color:"var(--green)"}}/><h2 className="font-display text-3xl font-bold">Community</h2></div>
              <form onSubmit={addPost} className="mt-5">
                <div className="grid sm:grid-cols-[1fr_2fr] gap-3"><input className="input" value={postName} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setPostName(e.target.value)} placeholder="Your name"/><input className="input" value={postMsg} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setPostMsg(e.target.value)} placeholder="Share a planting story or tip…"/></div>
                {postError && <p className="text-sm font-bold text-red-600 mt-2">{postError}</p>}
                <button disabled={busy} className="btn-primary mt-3 !py-2.5 text-sm disabled:opacity-60">Post to community</button>
              </form>
              <div className="mt-5 space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {posts.length===0 && <p className="text-sm rounded-xl p-4" style={{background:"var(--surface2)"}}>No community posts yet. Be the first to share a story.</p>}
                {posts.map(p=><article key={p.id} className="rounded-2xl border p-4" style={{borderColor:"var(--line)"}}><div className="flex justify-between gap-2"><b>{p.name}</b><span className="text-xs" style={{color:"var(--muted)"}}>{p.value.createdLabel}</span></div><p className="text-sm mt-1 leading-relaxed [overflow-wrap:anywhere]">{p.value.message}</p></article>)}
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="card p-6 sm:p-9 grid lg:grid-cols-2 gap-8">
            <div><span className="text-xs font-black tracking-widest uppercase" style={{color:"var(--green)"}}>About Us</span><h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">A mission measured in living trees.</h2><p className="mt-4 leading-relaxed" style={{color:"var(--muted)"}}>GreenEarth exists to make planting simple, visible and lasting. We work with local planters, choose species that suit each place, and help every tree survive its fragile first years.</p><div className="grid grid-cols-3 gap-3 mt-6">{[["Plant","Choose species & place"],["Grow","Water, track & protect"],["Protect","Care beyond year one"]].map(([t,d])=><div key={t} className="rounded-xl p-3" style={{background:"var(--surface2)"}}><b>{t}</b><p className="text-xs mt-1" style={{color:"var(--muted)"}}>{d}</p></div>)}</div></div>
            <div><h3 className="font-bold flex items-center gap-2"><Users size={19}/> The team behind the forest</h3><div className="grid sm:grid-cols-2 gap-3 mt-4">{[["Field Planting","Local planters & stewards"],["Tree Care","Watering & health checks"],["Community","Stories, schools & events"],["Technology","Tracking & certificates"]].map(([t,d])=><div key={t} className="rounded-xl border p-4" style={{borderColor:"var(--line)"}}><b>{t}</b><p className="text-sm mt-1" style={{color:"var(--muted)"}}>{d}</p></div>)}</div><p className="text-sm mt-4 flex gap-2"><Check className="text-emerald-600 shrink-0" size={18}/> Built by KarthikCodingSolutions · GreenEarth © 2026</p></div>
          </div>
        </section>
      </main>

      <footer className="border-t" style={{borderColor:"var(--line)"}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2"><span className="w-8 h-8 grid place-items-center rounded-lg text-white" style={{background:"var(--green)"}}><Leaf size={18}/></span><b>GreenEarth</b></div>
          <p className="text-sm text-center" style={{color:"var(--muted)"}}>© 2026 GreenEarth · KarthikCodingSolutions · All Rights Reserved</p>
          <div className="flex gap-2">{["Facebook","Instagram","X","LinkedIn"].map(s=><a key={s} href="#home" className="chip !py-1.5 !px-3 text-xs">{s}</a>)}</div>
        </div>
      </footer>

      {toast && <div role="status" className="fixed left-1/2 -translate-x-1/2 z-[60] bottom-5 max-w-[92vw] rounded-full px-5 py-3 text-sm font-bold text-white shadow-xl flex items-center gap-2" style={{background:"var(--ink)"}}><Check size={17}/> <span className="[overflow-wrap:anywhere]">{toast}</span></div>}

      {cert && <div className="fixed inset-0 z-[70] overflow-y-auto bg-black/60 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4" onClick={()=>setCert(null)}>
        <div className="min-h-full flex items-center justify-center"><div className="bg-white text-[#12271a] w-full max-w-[560px] rounded-[24px] p-6 sm:p-8 relative" onClick={e=>e.stopPropagation()}>
          <button onClick={()=>setCert(null)} aria-label="Close certificate" className="absolute right-4 top-4 w-9 h-9 grid place-items-center rounded-full bg-stone-100"><X size={18}/></button>
          <div className="text-center"><Leaf className="mx-auto text-emerald-700" size={34}/><p className="text-xs font-black tracking-[.22em] mt-3 text-emerald-700">GREENEARTH · CERTIFICATE OF ADOPTION</p><h2 className="font-display text-3xl font-black mt-2">This tree is yours to grow</h2><p className="text-sm text-stone-500 mt-2">{cert.value.createdLabel} · {cert.value.location}</p></div>
          <div className="border-2 border-dashed border-emerald-200 rounded-2xl p-5 mt-6 text-center"><div className="text-5xl">{cert.value.species==="Mango"?"🥭":cert.value.species==="Neem"?"🌿":cert.value.species==="Teak"?"🌳":cert.value.species==="Banyan"?"🌲":"🍃"}</div><div className="font-display text-2xl font-bold mt-2">{cert.value.species} Tree</div><p className="font-mono text-sm mt-1">{cert.id}</p><p className="italic mt-3">“{cert.value.dedication}”</p><p className="font-bold mt-2">— {cert.value.name}</p></div>
          <div className="grid grid-cols-3 gap-2 mt-4 text-center text-sm"><div className="bg-stone-100 rounded-xl p-3"><b className="block">{cert.value.growth}%</b>Growth</div><div className="bg-stone-100 rounded-xl p-3"><b className="block">{cert.value.ndvi.toFixed(2)}</b>NDVI</div><div className="bg-stone-100 rounded-xl p-3"><b className="block">{cert.value.co2} kg</b>CO₂ / yr</div></div>
          <div className="flex gap-2 mt-5"><button onClick={()=>shareTree(cert)} className="flex-1 rounded-full bg-emerald-700 text-white py-3 font-bold">Share tree</button><button onClick={()=>setCert(null)} className="flex-1 rounded-full border py-3 font-bold">Done</button></div>
        </div></div>
      </div>}
    </div>
  );
}
