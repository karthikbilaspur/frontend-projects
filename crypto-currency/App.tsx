/** @jsxRuntime classic */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, RefreshCw, Star, Sun, Moon, TrendingUp, TrendingDown, ArrowLeftRight, X, ChevronRight, GraduationCap, Coins, Activity, Globe, Eye } from "lucide-react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elementName: string]: any;
    }
  }
}

type Coin = { id:string; name:string; symbol:string; price:number; change:number; cap:number; supply:string; color:string; about:string; base:number };
const RATES = { USD:1, INR:83.2, EUR:0.92 } as const;
type Cur = keyof typeof RATES;
const COINS: Coin[] = [
  {id:"bitcoin",name:"Bitcoin",symbol:"BTC",price:67420,change:2.42,cap:1324000000000,supply:"19.83M BTC",color:"#f7931a",about:"The first and largest cryptocurrency by market capitalisation. In this demo it anchors the market and is used as a reference asset for conversion.",base:67420},
  {id:"ethereum",name:"Ethereum",symbol:"ETH",price:3428,change:3.18,cap:412000000000,supply:"120.4M ETH",color:"#627eea",about:"A programmable blockchain used for smart contracts and decentralised apps. Its demo price moves independently of Bitcoin in this simulation.",base:3428},
  {id:"solana",name:"Solana",symbol:"SOL",price:172.44,change:5.64,cap:79500000000,supply:"461M SOL",color:"#9945ff",about:"A high-throughput blockchain known in this demo for fast settlement and active developer activity.",base:172.44},
  {id:"cardano",name:"Cardano",symbol:"ADA",price:0.582,change:-1.24,cap:20800000000,supply:"35.7B ADA",color:"#3468d1",about:"A proof-of-stake network focused on research-led development and gradual protocol upgrades.",base:0.582},
  {id:"dogecoin",name:"Dogecoin",symbol:"DOGE",price:0.1624,change:-2.86,cap:23400000000,supply:"144.2B DOGE",color:"#c2a633",about:"A community-driven coin that began as a light-hearted project and remains highly sensitive to sentiment in this demo.",base:0.1624},
  {id:"polygon",name:"Polygon",symbol:"MATIC",price:0.842,change:1.08,cap:7800000000,supply:"9.28B MATIC",color:"#8247e5",about:"A scaling ecosystem designed to make Ethereum transactions faster and less expensive in demo scenarios.",base:0.842},
  {id:"chainlink",name:"Chainlink",symbol:"LINK",price:17.42,change:4.12,cap:10500000000,supply:"608M LINK",color:"#2a5ada",about:"A decentralised oracle network that connects blockchains to outside data in real-world use cases.",base:17.42},
  {id:"avalanche",name:"Avalanche",symbol:"AVAX",price:36.18,change:-0.64,cap:14600000000,supply:"404M AVAX",color:"#e84142",about:"A platform for custom blockchains and decentralised applications, with fast finality in this demo.",base:36.18},
  {id:"litecoin",name:"Litecoin",symbol:"LTC",price:84.62,change:0.92,cap:6300000000,supply:"74.6M LTC",color:"#a6b9d0",about:"An early Bitcoin alternative designed for faster blocks and everyday-style transfers in this demo.",base:84.62},
  {id:"polkadot",name:"Polkadot",symbol:"DOT",price:6.84,change:-1.92,cap:9800000000,supply:"1.43B DOT",color:"#e6007a",about:"A multi-chain network that lets independent blockchains share information in this demo model.",base:6.84},
];
const RANGES = ["1H","24H","7D","30D"] as const;
type Range = typeof RANGES[number];

async function api(action:string, args:any){
  const res = await fetch("actions", {method:"POST", headers:{"content-type":"application/json"}, body: JSON.stringify({action, args})});
  const json = await res.json();
  if(!res.ok || json.error) throw new Error(json.error || `Request failed (${res.status})`);
  return json.data;
}
function fmtMoney(v:number, cur:Cur){
  const rate = RATES[cur]; const val = v*rate;
  const sym = cur==="USD"?"$":cur==="INR"?"₹":"€";
  if(val>=1) return `${sym}${val.toLocaleString(undefined,{maximumFractionDigits:2})}`;
  return `${sym}${val.toFixed(4)}`;
}
function fmtCap(v:number, cur:Cur){
  const val=v*RATES[cur]; const sym=cur==="USD"?"$":cur==="INR"?"₹":"€";
  if(val>=1e12) return `${sym}${(val/1e12).toFixed(2)}T`;
  if(val>=1e9) return `${sym}${(val/1e9).toFixed(2)}B`;
  return `${sym}${val.toLocaleString()}`;
}
function seeded(seed:number){ let x=seed||1; return ()=>{ x=(x*9301+49297)%233280; return x/233280; }; }
function historyFor(coin:Coin, range:Range){
  const n = range==="1H"?24:range==="24H"?48:range==="7D"?56:60;
  const rand=seeded(coin.base*1000 + n*7 + range.length*13);
  const pts:number[]=[]; let v=coin.price/(1+coin.change/100);
  for(let i=0;i<n;i++){ v*=1+(rand()-0.48)*0.018; pts.push(v); }
  pts.push(coin.price); return pts;
}
function Sparkline({coin}:{coin:Coin}){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const c=ref.current; if(!c) return; const ctx=c.getContext("2d"); if(!ctx) return;
    const pts=historyFor(coin,"7D"); const w=c.width,h=c.height; ctx.clearRect(0,0,w,h);
    const min=Math.min(...pts), max=Math.max(...pts); const up=coin.change>=0; ctx.beginPath();
    pts.forEach((p,i)=>{ const x=i/(pts.length-1)*w; const y=h-3-((p-min)/((max-min)||1))*(h-6); i?ctx.lineTo(x,y):ctx.moveTo(x,y); });
    ctx.strokeStyle=up?"#22d39a":"#fb7185"; ctx.lineWidth=1.8; ctx.stroke();
    const last=pts[pts.length-1]; const ly=h-3-((last-min)/((max-min)||1))*(h-6);
    ctx.fillStyle=up?"#22d39a":"#fb7185"; ctx.beginPath(); ctx.arc(w-2,ly,2.4,0,Math.PI*2); ctx.fill();
  },[coin]);
  return <canvas ref={ref} width={96} height={30} aria-label={`7 day trend for ${coin.name}`} />;
}
function PriceChart({coin, range}:{coin:Coin; range:Range}){
  const ref=useRef<HTMLCanvasElement>(null);
  const [hover,setHover]=useState<number|null>(null);
  const pts=useMemo(()=>historyFor(coin,range),[coin,range]);
  useEffect(()=>{
    const c=ref.current; if(!c) return; const ctx=c.getContext("2d"); if(!ctx) return;
    const dpr=window.devicePixelRatio||1; const w=c.clientWidth,h=c.clientHeight; c.width=w*dpr; c.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    const min=Math.min(...pts), max=Math.max(...pts); const pad=12;
    const X=(i:number)=>pad+(i/(pts.length-1))*(w-pad*2); const Y=(v:number)=>pad+((max-v)/((max-min)||1))*(h-pad*2);
    ctx.strokeStyle="rgba(148,163,184,.14)"; ctx.lineWidth=1;
    [0.25,0.5,0.75].forEach(f=>{ ctx.beginPath(); ctx.moveTo(pad,pad+f*(h-pad*2)); ctx.lineTo(w-pad,pad+f*(h-pad*2)); ctx.stroke(); });
    const grad=ctx.createLinearGradient(0,0,0,h); const up=coin.change>=0; grad.addColorStop(0, up?"rgba(34,211,154,.30)":"rgba(251,113,133,.28)"); grad.addColorStop(1,"rgba(34,211,154,0)");
    ctx.beginPath(); ctx.moveTo(X(0),Y(pts[0])); pts.forEach((p:number,i:number)=>ctx.lineTo(X(i),Y(p))); ctx.lineTo(X(pts.length-1),h-pad); ctx.lineTo(X(0),h-pad); ctx.closePath(); ctx.fillStyle=grad; ctx.fill();
    ctx.beginPath(); pts.forEach((p:number,i:number)=>{ i?ctx.lineTo(X(i),Y(p)):ctx.moveTo(X(i),Y(p)); }); ctx.strokeStyle=up?"#22d39a":"#fb7185"; ctx.lineWidth=2.4; ctx.lineJoin="round"; ctx.stroke();
    if(hover!==null){ const hx=X(hover), hy=Y(pts[hover]); ctx.beginPath(); ctx.moveTo(hx,pad); ctx.lineTo(hx,h-pad); ctx.strokeStyle="rgba(255,255,255,.25)"; ctx.lineWidth=1; ctx.stroke(); ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(hx,hy,5,0,Math.PI*2); ctx.fill(); ctx.fillStyle=up?"#22d39a":"#fb7185"; ctx.beginPath(); ctx.arc(hx,hy,3,0,Math.PI*2); ctx.fill(); }
  },[pts,coin,hover]);
  return <div className="relative">
    <canvas ref={ref} className="h-[230px] w-full cursor-crosshair sm:h-[260px]" onMouseMove={(e: React.MouseEvent<HTMLCanvasElement>)=>{ const r=e.currentTarget.getBoundingClientRect(); const idx=Math.round(((e.clientX-r.left-12)/(r.width-24))*(pts.length-1)); setHover(Math.max(0,Math.min(pts.length-1,idx))); }} onMouseLeave={()=>setHover(null)} />
    {hover!==null && <div className="mono pointer-events-none absolute left-3 top-3 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-xs shadow-xl"><span className="text-[var(--muted)]">Demo price</span><div className="text-sm font-semibold text-[var(--text)]">{fmtMoney(pts[hover],"USD")}</div></div>}
  </div>;
}

export default function App(){
  const [theme,setTheme]=useState<"dark"|"light">("dark");
  const [currency,setCurrency]=useState<Cur>("USD");
  const [coins,setCoins]=useState<Coin[]>(COINS);
  const [loading,setLoading]=useState(true);
  const [loadError,setLoadError]=useState("");
  const [search,setSearch]=useState("");
  const [sort,setSort]=useState("market_cap_desc");
  const [filter,setFilter]=useState<"all"|"gainers"|"losers"|"watchlist">("all");
  const [selectedId,setSelectedId]=useState("bitcoin");
  const [range,setRange]=useState<Range>("24H");
  const [auto,setAuto]=useState(true);
  const [watchIds,setWatchIds]=useState<string[]>([]);
  const [watchRecordIds,setWatchRecordIds]=useState<Record<string,string>>({});
  const [watchSaving,setWatchSaving]=useState(false);
  const [toasts,setToasts]=useState<{id:number;msg:string}[]>([]);
  const [tutorial,setTutorial]=useState(false);
  const [step,setStep]=useState(0);
  const [amount,setAmount]=useState("1");
  const [fromCur,setFromCur]=useState("BTC");
  const [toCur,setToCur]=useState("USD");
  const [tickCount,setTickCount]=useState(0);
  const [lastUpdated,setLastUpdated]=useState(new Date());

  const toast=(msg:string)=>{ const id=Date.now()+Math.random(); setToasts((t:{id:number;msg:string}[])=>[...t,{id,msg}]); setTimeout(()=>setToasts((t:{id:number;msg:string}[])=>t.filter((x:{id:number;msg:string})=>x.id!==id)),3200); };
  useEffect(()=>{ const t=setTimeout(()=>setLoading(false),650); return ()=>clearTimeout(t); },[]);
  useEffect(()=>{ let alive=true;
    (async()=>{ try{ const data=await api("records.list",{collection:"watchlist"}); if(!alive) return; const recs=data.records||[]; const ids:string[]=[]; const map:Record<string,string>={}; recs.forEach((r:any)=>{ const cid=r?.value?.coinId; if(typeof cid==="string" && COINS.some(c=>c.id===cid)){ ids.push(cid); map[cid]=r.id; } }); setWatchIds(ids); setWatchRecordIds(map); }catch{ if(alive) setLoadError("Saved watchlist could not be loaded. Demo prices still work."); } })();
    return ()=>{alive=false};
  },[]);
  const tick=React.useCallback((label?:string)=>{
    setCoins((prev: Coin[])=>prev.map((c: Coin)=>{ const walk=(Math.random()-0.49)*0.009; const price=Math.max(0.0001,c.price*(1+walk)); return {...c, price, change: c.change + walk*100}; }));
    setTickCount((n:number)=>n+1); setLastUpdated(new Date()); if(label) toast(label);
  },[]);
  useEffect(()=>{ if(!auto) return; const id=setInterval(()=>tick(),5000); return ()=>clearInterval(id); },[auto,tick]);
  const selected=coins.find(c=>c.id===selectedId)||coins[0];
  const filtered=useMemo(()=>{
    const q=search.trim().toLowerCase();
    let list=[...coins];
    if(q) list=list.filter((c:Coin)=>c.name.toLowerCase().includes(q)||c.symbol.toLowerCase().includes(q));
    if(filter==="gainers") list=list.filter(c=>c.change>=0);
    if(filter==="losers") list=list.filter(c=>c.change<0);
    if(filter==="watchlist") list=list.filter(c=>watchIds.includes(c.id));
    if(sort==="market_cap_desc") list.sort((a,b)=>b.cap-a.cap);
    if(sort==="market_cap_asc") list.sort((a,b)=>a.cap-b.cap);
    if(sort==="price_desc") list.sort((a,b)=>b.price-a.price);
    if(sort==="price_asc") list.sort((a,b)=>a.price-b.price);
    if(sort==="change_desc") list.sort((a,b)=>b.change-a.change);
    if(sort==="change_asc") list.sort((a,b)=>a.change-b.change);
    if(sort==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
    return list;
  },[coins,search,sort,filter,watchIds]);
  const totalCap=coins.reduce((s:number,c:Coin)=>s+c.cap,0);
  const btc=coins.find((c:Coin)=>c.id==="bitcoin")!;
  const toggleWatch=async(coin:Coin)=>{
    if(watchSaving) return; setWatchSaving(true);
    const isOn=watchIds.includes(coin.id);
    try{
      if(isOn){ const rid=watchRecordIds[coin.id]; if(rid) await api("records.delete",{collection:"watchlist",id:rid}); setWatchIds((v:string[])=>v.filter((x:string)=>x!==coin.id)); setWatchRecordIds((m:Record<string,string>)=>{const n={...m}; delete n[coin.id]; return n;}); toast(`${coin.name} removed from watchlist`); }
      else { const created=await api("records.create",{collection:"watchlist", value:{coinId:coin.id}, idempotency_key:`watchlist-${coin.id}`}); setWatchIds((v:string[])=>[...v,coin.id]); setWatchRecordIds((m:Record<string,string>)=>({...m,[coin.id]:created.id})); toast(`${coin.name} added to watchlist`); }
    }catch(e){ toast("Watchlist could not be saved. Please try again."); }
    setWatchSaving(false);
  };
  const fromPrice = fromCur==="USD"?1:fromCur==="INR"?1/83.2:coins.find((c:Coin)=>c.symbol===fromCur)?.price||1;
  const toPrice = toCur==="USD"?1:toCur==="INR"?1/83.2:coins.find((c:Coin)=>c.symbol===toCur)?.price||1;
  const converted = (parseFloat(amount)||0)*fromPrice/toPrice;
  const chips:[typeof filter,string][]=[["all","All"],["gainers","Gainers"],["losers","Losers"],["watchlist","Watchlist only"]];
  const steps=[
    {title:"Explore the market", body:"Use search, sort and filter chips to find a coin. The table updates as demo prices move."},
    {title:"Inspect a coin", body:"Select any row to open its detail card and price chart. Switch 1H, 24H, 7D or 30D to regenerate demo history."},
    {title:"Try the tools", body:"Star coins to keep them in your watchlist and use the converter for demo-only estimates. Nothing here trades real assets."},
  ];

  return <div data-safe-area-inset-root data-theme={theme} style={{boxSizing:"border-box",paddingTop:"var(--safe-area-inset-top)",minHeight:"100vh",background:"var(--bg)",color:"var(--text)"}} className="overflow-x-clip">
    <header data-safe-area-sticky-top style={{top:"var(--safe-area-inset-top)"}} className="sticky z-30 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22d39a] text-[#06110d]"><Coins size={22}/></div>
          <div className="min-w-0"><p className="display truncate text-[17px] font-bold leading-tight">Crypto Tracker</p><p className="truncate text-xs text-[var(--muted)]">KarthikCodingSolutions</p></div>
          <span className="ml-1 hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-400 sm:flex"><span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400"/>Live Demo</span>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1.5 text-xs"><Globe size={14}/><span className="hidden sm:inline">Currency</span><select aria-label="Currency" value={currency} onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setCurrency(e.target.value as Cur)} className="bg-transparent font-semibold outline-none"><option value="USD">USD</option><option value="INR">INR</option><option value="EUR">EUR</option></select></label>
          <button onClick={()=>{setTheme((t: "dark" | "light")=>t==="dark"?"light":"dark"); toast(theme==="dark"?"Light theme on":"Dark theme on");}} className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold" aria-label="Toggle theme">{theme==="dark"?<Sun size={16}/>:<Moon size={16}/>}<span className="hidden sm:inline">{theme==="dark"?"Light":"Dark"}</span></button>
          <button onClick={()=>{setTutorial(true); setStep(0);}} className="flex items-center gap-1.5 rounded-lg bg-[#22d39a] px-3 py-2 text-xs font-bold text-[#06110d]"><GraduationCap size={15}/> Tutorial</button>
        </div>
      </div>
    </header>

    <main className="mx-auto max-w-[1280px] px-4 pb-14 pt-7 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="display text-[clamp(28px,4vw,44px)] font-bold leading-[1.05] tracking-tight">Market Overview</h1><p className="mt-2 max-w-[640px] text-sm leading-relaxed text-[var(--muted)]">Simulated demo data that updates locally. No real trading, wallets, or payments.</p></div>
        <p className="mono text-xs text-[var(--muted)]">Updated {lastUpdated.toLocaleTimeString()} · Tick {tickCount}</p>
      </div>

      {loadError && <div role="alert" className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-200"><span>{loadError}</span><button onClick={()=>setLoadError("")} aria-label="Dismiss notice"><X size={16}/></button></div>}

      <section className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Market statistics">
        {[
          {label:"Total Market Cap (demo)", value:fmtCap(totalCap,currency), icon:<Globe size={16}/>, sub:"Across 10 demo coins"},
          {label:"24h Volume (demo)", value:fmtCap(totalCap*0.083,currency), icon:<Activity size={16}/>, sub:"Simulated trading activity"},
          {label:"BTC Dominance", value:`${((btc.cap/totalCap)*100).toFixed(1)}%`, icon:<TrendingUp size={16}/>, sub:"Bitcoin share of demo cap"},
          {label:"Active Coins", value:"10", icon:<Coins size={16}/>, sub:`Watchlist: ${watchIds.length}`},
        ].map(s=><div key={s.label} className="rise rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4"><div className="flex items-center justify-between text-[var(--muted)]">{s.icon}<span className="text-[11px] font-semibold uppercase tracking-wider">{s.label}</span></div><p className="mono mt-3 text-[clamp(20px,3vw,30px)] font-semibold leading-none [overflow-wrap:anywhere]">{s.value}</p><p className="mt-2 text-xs text-[var(--muted)]">{s.sub}</p></div>)}
      </section>

      <section className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5"><Search size={17} className="shrink-0 text-[var(--muted)]"/><input value={search} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setSearch(e.target.value)} placeholder="Search cryptocurrencies..." className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"/></label>
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-sm"><span className="text-xs text-[var(--muted)]">Sort</span><select value={sort} onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setSort(e.target.value)} className="bg-transparent font-medium outline-none"><option value="market_cap_desc">Market Cap (High to Low)</option><option value="market_cap_asc">Market Cap (Low to High)</option><option value="price_desc">Price (High to Low)</option><option value="price_asc">Price (Low to High)</option><option value="change_desc">Change (High to Low)</option><option value="change_asc">Change (Low to High)</option><option value="name">Name A–Z</option></select></label>
          <div className="flex items-center gap-2">
            <button onClick={()=>tick("Market refreshed")} className="flex items-center gap-2 rounded-xl border border-[var(--line)] px-3 py-2.5 text-sm font-semibold"><RefreshCw size={16}/> Refresh</button>
            <button onClick={()=>{setAuto((v: boolean)=>!v); toast(auto?"Auto-refresh paused":"Auto-refresh resumed");}} className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${auto?"bg-emerald-400/15 text-emerald-400 border border-emerald-400/30":"border border-[var(--line)]"}`} aria-pressed={auto}><span className={`h-2 w-2 rounded-full ${auto?"bg-emerald-400":"bg-[var(--muted)]"}`}/> Auto · 5s</button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">{chips.map(([v,label])=><button key={v} onClick={()=>setFilter(v)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${filter===v?"bg-[var(--text)] text-[var(--bg)]":"border border-[var(--line)] text-[var(--muted)]"}`}>{label}{v==="watchlist"?` · ${watchIds.length}`:""}</button>)}</div>
      </section>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]">
        <section className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]" aria-label="Cryptocurrency table">
          <div className="flex items-center justify-between px-4 pt-4"><h2 className="display text-lg font-bold">Top coins</h2><span className="text-xs text-[var(--muted)]">{filtered.length} shown</span></div>
          <div className="mt-3 overflow-x-auto">
            {loading ? <div className="space-y-2 px-4 pb-4">{[1,2,3,4,5].map(i=><div key={i} className="skeleton h-[58px] rounded-xl"/>)}</div> : filtered.length===0 ? <div className="px-4 pb-10 pt-6 text-center"><Search className="mx-auto text-[var(--muted)]"/><p className="mt-3 font-semibold">No coins found</p><p className="mt-1 text-sm text-[var(--muted)]">Try a different search or filter.</p><button onClick={()=>{setSearch(""); setFilter("all");}} className="mt-4 rounded-lg bg-[var(--text)] px-4 py-2 text-sm font-semibold text-[var(--bg)]">Clear search & filters</button></div> :
            <table className="w-full min-w-[680px] text-left text-sm"><thead><tr className="border-y border-[var(--line)] text-[11px] uppercase tracking-wider text-[var(--muted)]"><th className="px-4 py-3 font-semibold">Rank</th><th className="px-2 py-3 font-semibold">Coin</th><th className="px-2 py-3 text-right font-semibold">Price</th><th className="px-2 py-3 text-right font-semibold">24h</th><th className="px-2 py-3 text-right font-semibold">Market Cap</th><th className="px-2 py-3 text-right font-semibold">7d</th><th className="px-4 py-3 text-right font-semibold">Watch</th></tr></thead><tbody>{filtered.map((c: Coin,i: number)=><tr key={c.id} onClick={()=>{setSelectedId(c.id); setRange("24H");}} className={`cursor-pointer border-b border-[var(--line)]/60 transition hover:bg-[var(--surface2)] ${selectedId===c.id?"bg-[var(--surface2)]":""}`}><td className="mono px-4 py-3 text-[var(--muted)]">{i+1}</td><td className="px-2 py-3"><span className="flex items-center gap-2.5"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{background:c.color}}>{c.symbol[0]}</span><span className="min-w-0"><span className="block truncate font-semibold [overflow-wrap:anywhere]">{c.name}</span><span className="mono text-xs text-[var(--muted)]">{c.symbol}</span></span></span></td><td className="mono px-2 py-3 text-right font-semibold [overflow-wrap:anywhere]">{fmtMoney(c.price,currency)}</td><td className="px-2 py-3 text-right"><span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${c.change>=0?"bg-emerald-400/10 text-emerald-400":"bg-rose-400/10 text-rose-400"}`}>{c.change>=0?<TrendingUp size={13}/>:<TrendingDown size={13}/>}{c.change>=0?"+":""}{c.change.toFixed(2)}%</span></td><td className="mono px-2 py-3 text-right text-[var(--muted)]">{fmtCap(c.cap,currency)}</td><td className="px-2 py-3"><div className="flex justify-end"><Sparkline coin={c}/></div></td><td className="px-4 py-3 text-right"><button aria-label={`${watchIds.includes(c.id)?"Remove":"Add"} ${c.name} ${watchIds.includes(c.id)?"from":"to"} watchlist`} aria-pressed={watchIds.includes(c.id)} onClick={(e: React.MouseEvent<HTMLButtonElement>)=>{e.stopPropagation(); toggleWatch(c);}} className={`rounded-full p-2 ${watchIds.includes(c.id)?"text-amber-400":"text-[var(--muted)] hover:text-amber-400"}`}><Star size={18} fill={watchIds.includes(c.id)?"currentColor":"none"}/></button></td></tr>)}</tbody></table>}
          </div>
          <p className="px-4 py-3 text-xs text-[var(--muted)]">Select a row to view its chart and details. Prices are simulated.</p>
        </section>

        <div className="space-y-4">
          <section className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5" aria-label="Selected coin details">
            <div className="flex items-start justify-between gap-3"><div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white" style={{background:selected.color}}>{selected.symbol[0]}</span><div><h2 className="display text-xl font-bold [overflow-wrap:anywhere]">{selected.name}</h2><p className="mono text-xs text-[var(--muted)]">{selected.symbol} · Rank {coins.findIndex((c: Coin)=>c.id===selected.id)+1}</p></div></div><button onClick={()=>toggleWatch(selected)} className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${watchIds.includes(selected.id)?"border-amber-400/40 text-amber-400":"border-[var(--line)]"}`}><Star size={14} fill={watchIds.includes(selected.id)?"currentColor":"none"}/> {watchIds.includes(selected.id)?"Watching":"Watchlist"}</button></div>
            <p className="mono mt-5 text-[clamp(30px,5vw,42px)] font-bold leading-none [overflow-wrap:anywhere]">{fmtMoney(selected.price,currency)}</p>
            <p className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-bold ${selected.change>=0?"bg-emerald-400/10 text-emerald-400":"bg-rose-400/10 text-rose-400"}`}>{selected.change>=0?<TrendingUp size={15}/>:<TrendingDown size={15}/>}{selected.change>=0?"+":""}{selected.change.toFixed(2)}% today</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm"><div className="rounded-xl bg-[var(--bg)] p-3"><p className="text-xs text-[var(--muted)]">Market Cap</p><p className="mono mt-1 font-semibold [overflow-wrap:anywhere]">{fmtCap(selected.cap,currency)}</p></div><div className="rounded-xl bg-[var(--bg)] p-3"><p className="text-xs text-[var(--muted)]">Circulating Supply</p><p className="mono mt-1 font-semibold">{selected.supply}</p></div></div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">{selected.about}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><h3 className="font-semibold">Price chart</h3><div className="flex rounded-lg border border-[var(--line)] p-1">{RANGES.map(r=><button key={r} onClick={()=>setRange(r)} className={`rounded-md px-2.5 py-1.5 text-xs font-bold ${range===r?"bg-[var(--text)] text-[var(--bg)]":"text-[var(--muted)]"}`}>{r}</button>)}</div></div>
            <div className="mt-2"><PriceChart coin={selected} range={range}/><p className="mt-1 flex justify-between text-[11px] text-[var(--muted)]"><span>{range} demo history</span><span>Hover chart for value</span></p></div>
          </section>

          <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5" aria-label="Currency converter">
            <div className="flex items-center gap-2"><ArrowLeftRight size={18} className="text-emerald-400"/><h2 className="display text-lg font-bold">Converter</h2></div><p className="mt-1 text-xs text-[var(--muted)]">Demo rates, not real prices</p>
            <label className="mt-4 block text-xs font-semibold text-[var(--muted)]">Amount<input type="number" min="0" step="any" value={amount} onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setAmount(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5 text-sm outline-none"/></label>
            <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-end gap-2"><label className="text-xs font-semibold text-[var(--muted)]">From<select value={fromCur} onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setFromCur(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2 py-2.5 text-sm outline-none"><option>BTC</option><option>ETH</option><option>USD</option><option>INR</option></select></label><button onClick={()=>{setFromCur(toCur); setToCur(fromCur);}} aria-label="Swap converter currencies" className="rounded-full border border-[var(--line)] p-2.5"><ArrowLeftRight size={15}/></button><label className="text-xs font-semibold text-[var(--muted)]">To<select value={toCur} onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setToCur(e.target.value)} className="mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-2 py-2.5 text-sm outline-none"><option>USD</option><option>INR</option><option>BTC</option><option>ETH</option></select></label></div>
            <div className="mt-4 rounded-xl bg-emerald-400/10 p-4"><p className="text-xs text-[var(--muted)]">Converted value</p><p className="mono mt-1 text-xl font-bold [overflow-wrap:anywhere]">{converted.toLocaleString(undefined,{maximumFractionDigits:6})} {toCur}</p><p className="mt-1 text-xs text-[var(--muted)]">{amount||"0"} {fromCur} ≈ {converted.toLocaleString(undefined,{maximumFractionDigits:6})} {toCur}</p></div>
            <button onClick={()=>{ setAmount("1"); toast("Converter reset"); }} className="mt-3 w-full rounded-xl border border-[var(--line)] py-2.5 text-sm font-semibold">Reset amount</button>
          </section>

          <section className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4"><Eye className="shrink-0 text-amber-400"/><div><h2 className="font-bold">Watchlist · {watchIds.length}</h2><p className="text-xs text-[var(--muted)]">{watchIds.length?watchIds.map((id: string)=>coins.find((c: Coin)=>c.id===id)?.symbol).join(" · "):"Star coins to keep them here. Your watchlist is saved."}</p></div></section>
        </div>
      </div>

      <footer className="mt-10 border-t border-[var(--line)] pt-5 text-center text-xs leading-relaxed text-[var(--muted)]"><p>© 2026 KarthikCodingSolutions All Rights Reserved</p><p className="mx-auto mt-2 max-w-[760px]">Disclaimer: Demo data only, not financial advice, do not invest based on this.</p></footer>
    </main>

    {tutorial && <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Tutorial"><div className="min-h-full flex items-center justify-center p-4"><div className="w-full max-w-[520px] rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 shadow-2xl"><div className="flex items-start justify-between"><div><p className="text-xs font-bold text-emerald-400">STEP {step+1} OF 3</p><h2 className="display mt-2 text-2xl font-bold">{steps[step].title}</h2></div><button onClick={()=>setTutorial(false)} aria-label="Close tutorial" className="rounded-full border border-[var(--line)] p-2"><X size={16}/></button></div><p className="mt-3 leading-relaxed text-[var(--muted)]">{steps[step].body}</p><div className="mt-5 flex gap-1.5">{steps.map((_,i)=><span key={i} className={`h-1.5 flex-1 rounded-full ${i<=step?"bg-emerald-400":"bg-[var(--line)]"}`}/>)}</div><div className="mt-5 flex justify-between"><button onClick={()=>step>0?setStep(step-1):setTutorial(false)} className="rounded-lg border border-[var(--line)] px-4 py-2 text-sm font-semibold">{step===0?"Close":"Back"}</button><button onClick={()=>step<2?setStep(step+1):setTutorial(false)} className="flex items-center gap-1 rounded-lg bg-[#22d39a] px-4 py-2 text-sm font-bold text-[#06110d]">{step===2?"Finish":"Next"} <ChevronRight size={16}/></button></div></div></div></div>}
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-[60] flex w-full max-w-[420px] -translate-x-1/2 flex-col items-center gap-2 px-4" aria-live="polite">{toasts.map((t: {id:number;msg:string})=><div key={t.id} className="pointer-events-auto w-full rounded-xl border border-[var(--line)] bg-[#111a2a] px-4 py-3 text-center text-sm font-medium text-white shadow-2xl">{t.msg}</div>)}</div>
  </div>;
}
