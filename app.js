const starterProducts = [
 {id:"ic01",name:"The Solace",category:"Classic",price:1890,description:"A timeless shape with a softer edge.",tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=85"},
 {id:"ic02",name:"The Sunday",category:"Modern",price:2190,description:"Easy lines for slow afternoons.",tag:"NEW",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85"},
 {id:"ic03",name:"The Nomad",category:"Sport",price:1590,description:"A confident frame for days outside.",tag:"EVERYDAY",image:"https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=85"},
 {id:"ic04",name:"The Muse",category:"Statement",price:2490,description:"A little more character, naturally.",tag:"EDITOR'S PICK",image:"https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=85"},
 {id:"ic05",name:"The Coast",category:"Classic",price:1790,description:"Clean proportions. No fuss.",tag:"",image:"https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=800&q=85"},
 {id:"ic06",name:"The Outline",category:"Modern",price:2290,description:"A modern profile that goes with everything.",tag:"NEW",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85"},
 {id:"ic07",name:"The Pace",category:"Sport",price:1690,description:"Light on the face, strong on style.",tag:"",image:"https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=85"},
 {id:"ic08",name:"The Muse II",category:"Statement",price:2590,description:"For days that call for a bold finish.",tag:"LIMITED EDIT",image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85"}
];
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const money = n => "৳"+Number(n).toLocaleString("en-BD");
const safeRead = (key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let customProducts=safeRead("icare-products",[]);
let cart=safeRead("icare-cart",[]);
let wishlist=safeRead("icare-wishlist",[]);
let activeCategory="All";
let searchTerm="";
let toastTimer;
const products=()=>[...starterProducts,...customProducts];
const persist=()=>{localStorage.setItem("icare-cart",JSON.stringify(cart));localStorage.setItem("icare-wishlist",JSON.stringify(wishlist));localStorage.setItem("icare-products",JSON.stringify(customProducts));};
const toast=message=>{const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300)};
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderProducts(){
 let list=products().filter(p=>(activeCategory==="All"||p.category===activeCategory)&&((p.name+" "+p.description+" "+p.category).toLowerCase().includes(searchTerm)));
 const sort=$("#sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("#productCount").textContent=String(list.length).padStart(2,"0")+" PIECES";
 $("#productGrid").innerHTML=list.map(p=>{const saved=wishlist.includes(p.id);return `<article class="product-card"><div class="product-image"><img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)} sunglasses" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'">${p.tag?'<span class="product-tag">'+escapeHTML(p.tag)+'</span>':""}<button class="heart-button ${saved?'saved':''}" data-wish="${escapeHTML(p.id)}" aria-label="${saved?'Remove from':'Add to'} wishlist">${saved?'♥':'♡'}</button><button class="quick-add" data-add="${escapeHTML(p.id)}">ADD TO BAG　＋</button></div><div class="product-info"><div><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description)}</p></div><span class="product-price">${money(p.price)}</span></div></article>`}).join("");
 $("#emptyState").hidden=list.length!==0;
}
function openPanel(id){closeLayers();$("#overlay").classList.add("visible");$("#"+id).classList.add("open");$("#"+id).setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeLayers(){$$(".side-panel").forEach(p=>{p.classList.remove("open");p.setAttribute("aria-hidden","true")});$$(".modal").forEach(m=>{m.classList.remove("open");m.setAttribute("aria-hidden","true")});$("#overlay").classList.remove("visible");document.body.style.overflow="";}
function openModal(id){closeLayers();const el=$("#"+id);el.classList.add("open");el.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function productById(id){return products().find(p=>p.id===id)}
function addToCart(id){const p=productById(id);if(!p)return;const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});persist();renderCart();toast(p.name+" added to your bag")}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<1)cart=cart.filter(x=>x.id!==id);persist();renderCart()}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+(productById(x.id)?.price||0)*x.qty,0);
 $("#cartCount").textContent=count;$("#bagHeadingCount").textContent="("+count+")";$("#cartSubtotal").textContent=money(total);$("#checkoutTotal").textContent=money(total);
 $("#cartItems").innerHTML=cart.length?cart.map(x=>{const p=productById(x.id);if(!p)return"";return `<div class="cart-row"><img src="${escapeHTML(p.image)}" alt=""><div><h4>${escapeHTML(p.name)}</h4><p>${money(p.price)}</p><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">＋</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove item">×</button></div>`}).join(""):'<div class="empty-panel">Your bag is waiting for something good.</div>';
 $("#checkoutButton").disabled=!cart.length;$("#checkoutButton").style.opacity=cart.length?1:.45;
}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];persist();renderProducts();renderWishlist();$("#wishlistCount").textContent=wishlist.length}
function renderWishlist(){
 $("#wishlistCount").textContent=wishlist.length;
 const items=wishlist.map(productById).filter(Boolean);
 $("#wishlistItems").innerHTML=items.length?items.map(p=>`<div class="wish-row"><img src="${escapeHTML(p.image)}" alt=""><div><h4>${escapeHTML(p.name)}</h4><p>${money(p.price)}</p><button class="text-button" data-add="${p.id}">Add to bag ↗</button></div><button class="remove-item" data-wish="${p.id}" aria-label="Remove from wishlist">×</button></div>`).join(""):'<div class="empty-panel">Save the frames you love and find them here.</div>';
}
$("#productGrid").addEventListener("click",e=>{const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]");if(add)addToCart(add.dataset.add);if(wish)toggleWish(wish.dataset.wish)});
$("#cartItems").addEventListener("click",e=>{const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");if(qty)changeQty(qty.dataset.qty,Number(qty.dataset.delta));if(remove){cart=cart.filter(x=>x.id!==remove.dataset.remove);persist();renderCart()}});
$("#wishlistItems").addEventListener("click",e=>{const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]");if(add)addToCart(add.dataset.add);if(wish)toggleWish(wish.dataset.wish)});
$("#categoryFilters").addEventListener("click",e=>{const chip=e.target.closest("[data-category]");if(!chip)return;activeCategory=chip.dataset.category;$$(".filter-chip").forEach(x=>x.classList.toggle("active",x===chip));renderProducts()});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();renderProducts()});
$("#sortSelect").addEventListener("change",renderProducts);
$("#clearFilters").addEventListener("click",()=>{activeCategory="All";searchTerm="";$("#searchInput").value="";$$(".filter-chip").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));renderProducts()});
$("#cartToggle").addEventListener("click",()=>{renderCart();openPanel("cartPanel")});
$("#wishlistToggle").addEventListener("click",()=>{renderWishlist();openPanel("wishlistPanel")});
$("#searchToggle").addEventListener("click",()=>{$("#searchInput").focus();$("#shop").scrollIntoView({behavior:"smooth"})});
$("#menuToggle").addEventListener("click",()=>$("#mainNav")?.classList.toggle("open"));
$("#manageToggle").addEventListener("click",()=>openModal("manageModal"));
$("#checkoutButton").addEventListener("click",()=>{if(cart.length)openModal("checkoutModal")});
$("#overlay").addEventListener("click",closeLayers);
$$("[data-close]").forEach(b=>b.addEventListener("click",closeLayers));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLayers()});
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length)return;
 const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 const order={reference:"IC-"+Date.now().toString().slice(-7),customer:data,items:cart.map(x=>({...x,product:productById(x.id)?.name||"Frame"})),total:cart.reduce((s,x)=>s+(productById(x.id)?.price||0)*x.qty,0),createdAt:new Date().toISOString()};
 const orders=safeRead("icare-demo-orders",[]);orders.push(order);localStorage.setItem("icare-demo-orders",JSON.stringify(orders));
 cart=[];persist();renderCart();e.currentTarget.reset();closeLayers();toast("Demo order "+order.reference+" saved on this device");
});
let pendingImage="";
$("#productForm").photo?.addEventListener("change",()=>{});
$("#productForm").elements.photo.addEventListener("change",e=>{
 const file=e.target.files[0];pendingImage="";
 if(!file)return;if(!file.type.startsWith("image/")){toast("Please choose an image file");return}
 if(file.size>1200000){toast("Please choose an image under 1.2 MB");e.target.value="";return}
 const reader=new FileReader();reader.onload=()=>{pendingImage=reader.result;$("#uploadPreview").innerHTML='<img src="'+pendingImage+'" alt="Selected product preview">'};reader.readAsDataURL(file);
});
$("#productForm").addEventListener("submit",e=>{
 e.preventDefault();if(!pendingImage){toast("Choose a product photo first");return}
 const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 customProducts.push({id:"custom-"+Date.now(),name:data.name.trim(),category:data.category,price:Number(data.price),description:data.description.trim()||"A new addition to the collection.",tag:"NEW",image:pendingImage});
 try{persist()}catch(err){customProducts.pop();toast("Storage is full. Try a smaller photo.");return}
 e.currentTarget.reset();pendingImage="";$("#uploadPreview").textContent="Your product photo preview appears here.";closeLayers();renderProducts();toast("Your frame was added on this device");
});
renderProducts();renderCart();renderWishlist();
// Give the mobile navigation a stable selector without changing the desktop layout.
$(".main-nav").id="mainNav";