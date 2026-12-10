const container=document.getElementById('poke-container');
const COLORS={fire:'#FDDFDF',grass:'#DEFDE0',electric:'#FCF7DE',water:'#DEF3FD',ground:'#f4e7da',rock:'#d5d5d4',fairy:'#fceaff',poison:'#c8f0c8',bug:'#f8d5a3',dragon:'#97b3e6',psychic:'#eaeda1',flying:'#F5F5F5',fighting:'#E6E0D4',normal:'#F5F5F5',ice:'#d0f0ff',ghost:'#d8c8ff',steel:'#d9d9d9'};
let all=[], filtered=[], currentId=1;
let favs=[]; try{ favs=JSON.parse(localStorage.getItem('pokedexFavs')||'[]'); }catch{ favs=[]; }
const cap=s=>s[0].toUpperCase()+s.slice(1);
function statMap(data){ const m={}; data.stats.forEach(s=>m[s.stat.name]=s.base_stat); return {hp:m.hp||0,attack:m.attack||0,defense:m.defense||0,'special-attack':m['special-attack']||0,'special-defense':m['special-defense']||0,speed:m.speed||0}; }
async function fetchAll(){
  document.getElementById('status').textContent='Loading Pokemon...';
  try{
    const listRes=await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
    const list=await listRes.json();
    const chunk=(a,n)=>{let r=[];for(let i=0;i<a.length;i+=n)r.push(a.slice(i,i+n));return r;};
    for(const group of chunk(list.results,30)){
      const batch=await Promise.all(group.map(async p=>{
        const r=await fetch(p.url); const d=await r.json();
        return {id:d.id,name:d.name,image:d.sprites.other['official-artwork'].front_default||d.sprites.front_default,types:d.types.map(t=>t.type.name),stats:statMap(d),height:d.height,weight:d.weight,abilities:d.abilities.map(a=>a.ability.name)};
      }));
      all.push(...batch); all.sort((a,b)=>a.id-b.id); render(); document.getElementById('status').textContent=`Loaded ${all.length} / 151...`;
    }
    document.getElementById('status').textContent='Loaded all 151 Pokemon.';
    populateCompare(); showDetails(1);
  }catch(e){ document.getElementById('status').textContent='Failed to load from PokeAPI. Check your connection and refresh.'; }
}
function applyFilters(){
  const type=document.getElementById('pokemon-filter').value;
  const q=document.getElementById('search-input').value.trim().toLowerCase();
  filtered=all.filter(p=>{
    if(type==='favorites') return favs.includes(p.id);
    if(type!=='all' && !p.types.includes(type)) return false;
    if(q && !p.name.includes(q) && String(p.id)!==q) return false;
    return true;
  });
  document.getElementById('result-count').textContent=`Showing ${filtered.length} of ${all.length}`;
  render();
}
function render(){
  container.innerHTML=filtered.map(p=>{
    const color=COLORS[p.types[0]]||'#F5F5F5';
    return `<button class="pokemon" data-id="${p.id}" style="background:${color}"><div class="img-container"><img src="${p.image}" alt="${cap(p.name)}" loading="lazy"></div><div class="info"><span class="number">#${String(p.id).padStart(3,'0')}</span><h3>${cap(p.name)}</h3><small>Type: ${p.types.join(', ')}</small><span class="fav">${favs.includes(p.id)?'★':''}</span></div></button>`;
  }).join('');
}
function showDetails(id){
  const p=all.find(x=>x.id===id); if(!p) return; currentId=id;
  document.getElementById('pokemon-name').textContent=`#${String(p.id).padStart(3,'0')} ${cap(p.name)}`;
  document.getElementById('pokemon-types').textContent='Type: '+p.types.join(', ');
  document.getElementById('pokemon-details').textContent=`Height: ${p.height/10} m • Weight: ${p.weight/10} kg • Abilities: ${p.abilities.join(', ')}`;
  document.getElementById('pokemon-image').src=p.image; document.getElementById('pokemon-image').alt=cap(p.name);
  document.getElementById('pokemon-stats').innerHTML=Object.entries(p.stats).map(([k,v])=>`<div class="stat"><span>${k}</span><div class="bar"><span style="width:${Math.min(100,v)}%"></span></div><b>${v}</b></div>`).join('');
  document.getElementById('fav-button').textContent=favs.includes(id)?'Unfavorite ★':'Favorite ☆';
  document.querySelectorAll('.pokemon').forEach(el=>el.classList.toggle('selected', Number(el.dataset.id)===id));
}
container.addEventListener('click',e=>{ const b=e.target.closest('[data-id]'); if(b) showDetails(Number(b.dataset.id)); });
document.getElementById('previous-button').addEventListener('click',()=>showDetails(currentId>1?currentId-1:151));
document.getElementById('next-button').addEventListener('click',()=>showDetails(currentId<151?currentId+1:1));
document.getElementById('random-button').addEventListener('click',()=>showDetails(Math.floor(Math.random()*151)+1));
document.getElementById('fav-button').addEventListener('click',()=>{ favs=favs.includes(currentId)?favs.filter(x=>x!==currentId):[...favs,currentId]; localStorage.setItem('pokedexFavs',JSON.stringify(favs)); showDetails(currentId); applyFilters(); });
document.getElementById('search-button').addEventListener('click',applyFilters);
document.getElementById('search-input').addEventListener('input',applyFilters);
document.getElementById('pokemon-filter').addEventListener('change',applyFilters);
document.getElementById('clear-button').addEventListener('click',()=>{ document.getElementById('search-input').value=''; document.getElementById('pokemon-filter').value='all'; applyFilters(); });
function populateCompare(){
  const s1=document.getElementById('compare-select-1'), s2=document.getElementById('compare-select-2');
  s1.innerHTML=''; s2.innerHTML='';
  all.forEach(p=>{ const o=document.createElement('option'); o.value=p.id; o.textContent=cap(p.name); s1.appendChild(o); s2.appendChild(o.cloneNode(true)); });
  s2.value=4;
}
document.getElementById('compare-stats-button').addEventListener('click',()=>{
  const a=all.find(p=>p.id===Number(document.getElementById('compare-select-1').value));
  const b=all.find(p=>p.id===Number(document.getElementById('compare-select-2').value));
  if(!a||!b) return;
  const stats=Object.keys(a.stats);
  document.getElementById('compare-stats-result').innerHTML=`<table><thead><tr><th>Stat</th><th>${cap(a.name)}</th><th>${cap(b.name)}</th><th>Winner</th></tr></thead><tbody>${stats.map(s=>`<tr><td>${s}</td><td class="${a.stats[s]>=b.stats[s]?'win':''}">${a.stats[s]}</td><td class="${b.stats[s]>a.stats[s]?'win':''}">${b.stats[s]}</td><td>${a.stats[s]===b.stats[s]?'Tie':a.stats[s]>b.stats[s]?cap(a.name):cap(b.name)}</td></tr>`).join('')}</tbody></table>`;
});
filtered=all; fetchAll();
