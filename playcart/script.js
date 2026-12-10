(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const STORE = "playcart-v1";
  const products = [
    {id:1,name:"Studio Wireless Headphones",category:"Tech",price:2499,rating:4.9,tag:"BESTSELLER",desc:"Your soundtrack, without the noise.",emoji:"🎧",bg:"#e8e8df"},
    {id:2,name:"Everyday Runner Sneakers",category:"Style",price:3199,rating:4.8,tag:"NEW DROP",desc:"Comfort made for the long run.",emoji:"👟",bg:"#e8e6e1"},
    {id:3,name:"Pocket Bluetooth Speaker",category:"Tech",price:1499,rating:4.7,tag:"GOOD PICK",desc:"Big sound. Tiny footprint.",emoji:"🔊",bg:"#e2e9e4"},
    {id:4,name:"Minimal Desk Lamp",category:"Home",price:1899,rating:4.8,tag:"EDITOR'S PICK",desc:"A softer glow for late ideas.",emoji:"💡",bg:"#eee8db"},
    {id:5,name:"Everyday Canvas Tote",category:"Style",price:799,rating:4.6,tag:"EASY FAVORITE",desc:"Room for all the little things.",emoji:"👜",bg:"#e8e5dd"},
    {id:6,name:"Smart Fitness Watch",category:"Tech",price:2799,rating:4.9,tag:"TOP RATED",desc:"Keep your goals in sight.",emoji:"⌚",bg:"#e3e9e5"},
    {id:7,name:"Ceramic Coffee Set",category:"Home",price:1199,rating:4.7,tag:"SLOW MORNINGS",desc:"Make your everyday ritual better.",emoji:"☕",bg:"#eee5db"},
    {id:8,name:"Classic Street Cap",category:"Style",price:649,rating:4.5,tag:"UNDER ₹700",desc:"An easy finish to any fit.",emoji:"🧢",bg:"#e7e9df"}
  ];
  const defaults = {name:"Guest",points:0,wins:0,losses:0,draws:0,round:0,streak:0,cart:[],wishlist:[],orders:[]};
  let state = load();
  let activeCategory = "All";
  let toastTimer;
  function load(){try{return {...defaults,...JSON.parse(localStorage.getItem(STORE)||"{}")}}catch{return {...defaults}}}
  function save(){localStorage.setItem(STORE,JSON.stringify(state));renderStats();renderCart();renderWishlist();renderHeader()}
  function money(n){return "₹"+Number(n).toLocaleString("en-IN")}
  function product(id){return products.find(p=>p.id===Number(id))}
  function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400)}
  function renderHeader(){$("#playerNameLabel").textContent=state.name;$("#avatarInitial").textContent=(state.name[0]||"G").toUpperCase();$("#cartCount").textContent=state.cart.reduce((n,x)=>n+x.qty,0);$("#wishCount").textContent=state.wishlist.length;$("#wishlistHeadingCount").textContent=`(${state.wishlist.length})`;$("#cartHeadingCount").textContent=`(${state.cart.reduce((n,x)=>n+x.qty,0)})`}
  function renderStats(){$("#walletPoints").textContent=state.points.toLocaleString("en-IN");$("#winStat").textContent=state.wins;$("#orderStat").textContent=state.orders.length;$("#gameWins").textContent=state.wins;$("#gameLosses").textContent=state.losses;$("#gameDraws").textContent=state.draws;$("#roundLabel").textContent=`ROUND ${String(state.round+1).padStart(2,"0")}`}
  function renderProducts(){
    let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.desc}`.toLowerCase().includes($("#searchInput").value.toLowerCase())));
    const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);
    $("#productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-visual" style="--product-bg:${p.bg}"><span class="product-emoji" aria-hidden="true">${p.emoji}</span><span class="product-tag">${p.tag}</span><button class="heart-button ${state.wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="${state.wishlist.includes(p.id)?"Remove from":"Add to"} wishlist">${state.wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category}</span><div class="product-title-row"><h3 class="product-title">${p.name}</h3><span class="rating">★ ${p.rating}</span></div><p class="product-desc">${p.desc}</p><div class="product-buy-row"><strong class="product-price">${money(p.price)}</strong><button class="add-button" data-add="${p.id}">+ Add</button></div></div></article>`).join("");
    $("#emptyProducts").classList.toggle("hidden",list.length!==0);
  }
  function renderWishlist(){const list=state.wishlist.map(product).filter(Boolean);$("#wishlistItems").innerHTML=list.length?list.map(p=>`<div class="mini-item"><div class="mini-thumb" style="display:grid;place-items:center;font-size:21px">${p.emoji}</div><div class="mini-item-info"><strong>${p.name}</strong><small>${money(p.price)}</small></div><button data-wish="${p.id}" aria-label="Remove ${p.name} from wishlist">×</button></div>`).join(""):'<p class="muted">Tap the heart on a product to save it here.</p>'}
  function renderCart(){const count=state.cart.reduce((n,x)=>n+x.qty,0);$("#cartItems").innerHTML=count?state.cart.map(item=>{const p=product(item.id);return p?`<div class="mini-item"><div class="mini-thumb" style="display:grid;place-items:center;font-size:21px">${p.emoji}</div><div class="mini-item-info"><strong>${p.name}</strong><small>${money(p.price)} · Qty ${item.qty}</small></div><button data-remove="${p.id}" aria-label="Remove ${p.name} from cart">×</button></div>`:""}).join(""):'<p class="muted">Your bag is waiting for something good.</p>';
    const subtotal=state.cart.reduce((n,x)=>n+(product(x.id)?.price||0)*x.qty,0);const discount=Math.min(Math.floor(state.points/100)*10,subtotal);$("#cartSubtotal").textContent=money(subtotal);$("#pointsDiscount").textContent="−"+money(discount);$("#cartTotal").textContent=money(subtotal-discount);$("#checkoutButton").disabled=!count;$("#checkoutButton").style.opacity=count?1:.5;renderHeader()}
  function addToCart(id){const item=state.cart.find(x=>x.id===id);if(item)item.qty++;else state.cart.push({id,qty:1});save();toast("Added to your bag ✦")}
  function toggleWish(id){state.wishlist=state.wishlist.includes(id)?state.wishlist.filter(x=>x!==id):[...state.wishlist,id];save();renderProducts();toast(state.wishlist.includes(id)?"Saved to wishlist ♡":"Removed from wishlist")}
  const hands={rock:"✊",paper:"✋",scissors:"✌️"};
  function play(move){const choices=["rock","paper","scissors"];const bot=choices[Math.floor(Math.random()*3)];let result;if(move===bot){result="draw";state.draws++;state.streak=0}else if((move==="rock"&&bot==="scissors")||(move==="paper"&&bot==="rock")||(move==="scissors"&&bot==="paper")){result="win";state.wins++;state.streak++;state.points+=25;if(state.streak===3){state.points+=50;state.streak=0;toast("Three-win streak! Bonus +50 points 🎉")}else toast("You won! +25 PlayPoints ✦")}else{result="loss";state.losses++;state.streak=0;toast("The bot got this one. Try again!")}
    state.round++;$("#playerHand").textContent=hands[move];$("#botHand").textContent=hands[bot];$("#gameResult").textContent=result==="win"?"You win this round — +25 PlayPoints!":result==="draw"?"It's a draw. Go again!":"PlayBot takes this round. Rematch?";$("#gameResult").style.color=result==="win"?"#718b4d":result==="loss"?"#d17a61":"#9b8a52";save()}
  function subtotal(){return state.cart.reduce((n,x)=>n+(product(x.id)?.price||0)*x.qty,0)}
  function preview(){const sub=subtotal(),discount=$("#usePoints").checked?Math.min(Math.floor(state.points/100)*10,sub):0;$("#checkoutPreview").textContent=`${money(sub-discount)} total · ${discount?money(discount)+" saved": "No points applied"}`}
  function placeOrder(){if(!state.cart.length)return;const sub=subtotal(),use=$("#usePoints").checked,discount=use?Math.min(Math.floor(state.points/100)*10,sub):0;const spent=discount*10;state.points=Math.max(0,state.points-spent);state.orders.unshift({id:"PC"+Date.now().toString().slice(-6),total:sub-discount,date:new Date().toLocaleDateString("en-IN")});state.cart=[];save();$("#checkoutDialog").close();toast("Demo order placed — thanks for playing & shopping!");}
  $("#productGrid").addEventListener("click",e=>{const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]");if(add)addToCart(Number(add.dataset.add));if(wish)toggleWish(Number(wish.dataset.wish))});
  $("#wishlistItems").addEventListener("click",e=>{const b=e.target.closest("[data-wish]");if(b)toggleWish(Number(b.dataset.wish))});
  $("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){state.cart=state.cart.filter(x=>x.id!==Number(b.dataset.remove));save();toast("Removed from bag") }});
  $("#categoryFilters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;$$(".filter-chip").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
  $("#searchInput").addEventListener("input",renderProducts);$("#sortSelect").addEventListener("change",renderProducts);
  $$(".move-button").forEach(b=>b.addEventListener("click",()=>play(b.dataset.move)));
  $("#resetGame").addEventListener("click",()=>{state.wins=state.losses=state.draws=state.round=state.streak=0;save();$("#playerHand").textContent="?";$("#botHand").textContent="🤖";$("#gameResult").textContent="Stats reset. Ready for a fresh round.";toast("Game stats reset")});
  $("#profileButton").addEventListener("click",()=>{$("#nameInput").value=state.name==="Guest"?"":state.name;$("#profileDialog").showModal()});
  $("#profileForm").addEventListener("submit",e=>{e.preventDefault();const name=$("#nameInput").value.trim();if(name){state.name=name;save();$("#profileDialog").close();toast(`Welcome to PlayCart, ${name}!`)}});
  $("#cartJump").addEventListener("click",()=>$("#cartPanel").scrollIntoView({behavior:"smooth"}));$("#wishlistJump").addEventListener("click",()=>$("#wishlistPanel").scrollIntoView({behavior:"smooth"}));
  $("#checkoutButton").addEventListener("click",()=>{if(!state.cart.length)return;$("#checkoutMessage").textContent=`You have ${state.cart.reduce((n,x)=>n+x.qty,0)} item(s) in your bag.`;$("#usePoints").checked=true;preview();$("#checkoutDialog").showModal()});
  $("#usePoints").addEventListener("change",preview);$("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();placeOrder()});
  $("#year").textContent=new Date().getFullYear();
  renderProducts();renderStats();renderHeader();renderCart();renderWishlist();
})();