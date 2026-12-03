const products=[
{id:1,name:"Extra Virgin Olive Oil",cat:"oils",size:"500 ml",price:320,tag:"Siwa",desc:"Fruity, peppery finish. Early harvest.",c:["#c9b45a","#8f9a3a"]},
{id:2,name:"Black Seed Oil",cat:"oils",size:"250 ml",price:260,tag:"Minya",desc:"Cold-pressed, bold and earthy.",c:["#4b3a2a","#231a12"]},
{id:3,name:"Sesame Oil",cat:"oils",size:"250 ml",price:210,tag:"Sohag",desc:"Lightly toasted, nutty and clean.",c:["#d9a441","#a8721f"]},
{id:4,name:"Raw Sidr Honey",cat:"honey",size:"350 g",price:540,tag:"Upper Egypt",desc:"Dark, rich and unfiltered.",c:["#c27a1a","#7d4a0c"]},
{id:5,name:"Clover Honey",cat:"honey",size:"500 g",price:320,tag:"Delta",desc:"Light and floral, everyday sweetness.",c:["#e6b94c","#c28b1d"]},
{id:6,name:"Medjool Dates",cat:"pantry",size:"500 g",price:290,tag:"Wadi",desc:"Soft, caramel-like, hand sorted.",c:["#7a4a2a","#4a2a14"]},
{id:7,name:"Whole Wheat Freekeh",cat:"pantry",size:"1 kg",price:140,tag:"Matrouh",desc:"Smoky roasted green wheat.",c:["#9aa65a","#66762d"]},
{id:8,name:"Dried Hibiscus",cat:"pantry",size:"250 g",price:95,tag:"Aswan",desc:"Deep red, tart, for karkadeh.",c:["#b0344a","#701a2d"]}];
const $=s=>document.querySelector(s);let cart=JSON.parse(localStorage.getItem("verdea-cart")||"{}");
const fmt=n=>n.toLocaleString("en-US")+" EGP";
function jar(c){return `<svg width="96" height="130" viewBox="0 0 96 130"><rect x="30" y="4" width="36" height="14" rx="3" fill="#3d4a2a"/><path d="M32 18h32c14 12 18 24 18 44v50c0 8-6 14-14 14H28c-8 0-14-6-14-14V62c0-20 4-32 18-44z" fill="${c[0]}"/><path d="M14 80h68v32c0 8-6 14-14 14H28c-8 0-14-6-14-14z" fill="${c[1]}" opacity=".55"/><rect x="26" y="52" width="44" height="40" rx="3" fill="#f6f1e7"/><line x1="33" y1="66" x2="63" y2="66" stroke="#3d4a2a" stroke-width="2"/><line x1="36" y1="75" x2="60" y2="75" stroke="#b4562f" stroke-width="1.5"/></svg>`}
function render(f="all"){$("#grid").innerHTML=products.filter(p=>f==="all"||p.cat===f).map(p=>`<article class="card"><div class="thumb" style="background:linear-gradient(160deg,${p.c[0]}22,${p.c[1]}33)">${jar(p.c)}</div><div class="body"><span class="tag">${p.tag}</span><h3>${p.name}</h3><p>${p.desc} ${p.size}.</p><div class="buy"><span class="price">${fmt(p.price)}</span><button class="add" data-id="${p.id}">Add to cart</button></div></div></article>`).join("")}
function save(){localStorage.setItem("verdea-cart",JSON.stringify(cart));drawCart()}
function drawCart(){const ids=Object.keys(cart);let t=0,n=0;$("#items").innerHTML=ids.length?ids.map(id=>{const p=products.find(x=>x.id==id),q=cart[id];t+=p.price*q;n+=q;return `<div class="row"><div class="sw" style="background:${p.c[0]}"></div><div class="info">${p.name}<small>${p.size} · ${fmt(p.price)}</small></div><div class="qty"><button data-d="-1" data-id="${id}">−</button>${q}<button data-d="1" data-id="${id}">+</button></div></div>`}).join(""):'<p class="empty">Your cart is empty.</p>';$("#total").textContent=fmt(t);$("#count").textContent=n}
const open=o=>{$("#drawer").classList.toggle("open",o);$("#scrim").classList.toggle("on",o)};
document.addEventListener("click",e=>{const t=e.target;
 if(t.dataset.f){document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c===t));render(t.dataset.f)}
 if(t.classList.contains("add")){cart[t.dataset.id]=(cart[t.dataset.id]||0)+1;save();open(true)}
 if(t.dataset.d){const id=t.dataset.id;cart[id]+=+t.dataset.d;if(cart[id]<1)delete cart[id];save()}
 if(t.id==="openCart")open(true);if(t.id==="closeCart"||t.id==="scrim")open(false);
 if(t.id==="checkout")alert("This is a demo store, so no order is placed. Thanks for looking around!")});
$("#news").addEventListener("submit",e=>{e.preventDefault();$("#msg").textContent="Thanks, you are on the list (demo).";e.target.reset()});
render();drawCart();
