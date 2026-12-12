const products = [
 {id:1,name:"Solara Pendant",category:"Necklaces",price:1899,tag:"BESTSELLER",desc:"Gold-plated · Minimal",img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Luna Hoops",category:"Earrings",price:1499,tag:"NEW",desc:"Everyday hoops · Lightweight",img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Thea Bracelet",category:"Bracelets",price:1299,tag:"",desc:"Delicate chain · Gold finish",img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Étoile Ring",category:"Rings",price:999,tag:"",desc:"Stackable · Adjustable",img:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Pearl Drop",category:"Earrings",price:1799,tag:"BESTSELLER",desc:"Freshwater pearl look",img:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Amara Layered Chain",category:"Necklaces",price:2199,tag:"",desc:"Layered look · Gold finish",img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"Mira Cuff",category:"Bracelets",price:1599,tag:"NEW",desc:"Sculptural · Open cuff",img:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"Dewdrop Ring",category:"Rings",price:1199,tag:"",desc:"Tiny detail · Everyday wear",img:"https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=700&q=80"},
 {id:9,name:"Celeste Choker",category:"Necklaces",price:2499,tag:"NEW",desc:"Statement choker · Gold finish",img:"https://images.unsplash.com/photo-1599459183200-59c7687a0276?auto=format&fit=crop&w=700&q=80"},
 {id:10,name:"Rosé Studs",category:"Earrings",price:899,tag:"",desc:"Tiny everyday studs",img:"https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80"},
 {id:11,name:"Golden Bloom Hoops",category:"Earrings",price:1699,tag:"BESTSELLER",desc:"Floral detail · Lightweight",img:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=80"},
 {id:12,name:"Iris Tennis Bracelet",category:"Bracelets",price:2299,tag:"NEW",desc:"Sparkling line bracelet",img:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80"},
 {id:13,name:"Serene Pearl Necklace",category:"Necklaces",price:2799,tag:"",desc:"Classic pearl-inspired style",img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
 {id:14,name:"Astra Signet Ring",category:"Rings",price:1399,tag:"",desc:"Modern polished finish",img:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80"},
 {id:15,name:"Twilight Layered Chain",category:"Necklaces",price:1999,tag:"BESTSELLER",desc:"Layered chains · Everyday style",img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80"},
 {id:16,name:"Meadow Charm Bracelet",category:"Bracelets",price:1499,tag:"",desc:"Delicate charm details",img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80"},
 {id:17,name:"Aurora Drop Earrings",category:"Earrings",price:1899,tag:"NEW",desc:"Elegant occasion drops",img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"},
 {id:18,name:"Dainty Heart Ring",category:"Rings",price:1099,tag:"",desc:"Sweet minimal heart detail",img:"https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=700&q=80"},
 {id:19,name:"Sculpted Gold Cuff",category:"Bracelets",price:1899,tag:"BESTSELLER",desc:"Bold yet timeless silhouette",img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"},
 {id:20,name:"Starlight Pendant",category:"Necklaces",price:1599,tag:"",desc:"Delicate star-inspired pendant",img:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=80"}
];
let cart = JSON.parse(localStorage.getItem("aureliaCart") || "[]");
let activeFilter = "All";
const money = n => "₹" + n.toLocaleString("en-IN");
const grid = document.getElementById("productGrid");
const toast = document.getElementById("toast");

function renderProducts(){
 const term = document.getElementById("searchInput").value.toLowerCase().trim();
 const shown = products.filter(p => (activeFilter==="All" || p.category===activeFilter) && (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term)));
 grid.innerHTML = shown.length ? shown.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.img}" alt="${p.name}" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="quick-add" onclick="addToCart(${p.id})">ADD TO BAG +</button></div><div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p><span class="price">${money(p.price)}</span></div></article>`).join("") : '<p class="empty">No pieces found. Try another search.</p>';
}
function saveCart(){localStorage.setItem("aureliaCart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your bag");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+x.qty*products.find(p=>p.id===x.id).price,0);
 document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("subtotal").textContent=money(total);
 const el=document.getElementById("cartItems");
 el.innerHTML=cart.length?cart.map(x=>{const p=products.find(z=>z.id===x.id);return `<div class="cart-row"><img src="${p.img}" alt="${p.name}"><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button></div></div><button class="remove" onclick="removeItem(${p.id})">Remove</button></div>`}).join(""):'<div class="empty">Your bag is waiting for something lovely.</div>';
}
function showToast(msg){toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200);}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.querySelectorAll(".collection-card").forEach(card=>card.addEventListener("click",()=>{activeFilter=card.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts();}));
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("checkoutBtn").addEventListener("click",()=>{const msg=document.getElementById("checkoutMessage");if(!cart.length){msg.textContent="Your bag is empty.";return;}msg.textContent="Demo checkout: your bag is ready. Connect a payment gateway and backend to accept real orders.";});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="Thank you for joining us! (Demo form)";e.target.reset();});

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = this.querySelector('[name="name"]').value.trim();
    const email = this.querySelector('[name="email"]').value.trim();
    const message = this.querySelector('[name="message"]').value.trim();

    // Replace with your WhatsApp number (country code + number)
    const whatsappNumber = "917717399874";

    const whatsappMessage = 
`Hello Aurelia Jewels!

New Contact Form Message 💎

Name: ${name}
Email: ${email}

Message:
${message}`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    document.getElementById("contactMessage").textContent =
        "Opening WhatsApp...";

    window.open(whatsappURL, "_blank");

    this.reset();
});

renderProducts();renderCart();
