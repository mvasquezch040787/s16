// ALMA Yogurt - logica de la tienda
/* ============ DATA ============ */
const FLAVORS = [
  { id:'fresa', name:'Fresas & Crema', desc:'Fresas maceradas de temporada sobre yogurt colado extra cremoso. El clásico de la casa.', img:'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&h=1000&fit=crop', color:'#E94F6A', kcal:120, protein:14, sugar:9, tag:'Más vendido' },
  { id:'mango', name:'Mango & Maracuyá', desc:'Mango ataulfo maduro con un toque ácido de maracuyá. Tropical, fresco y vibrante.', img:'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900&h=1000&fit=crop', color:'#FFB020', kcal:118, protein:13, sugar:11, tag:'De temporada' },
  { id:'arándano', name:'Arándano Silvestre', desc:'Arándanos enteros con vainilla natural. Antioxidantes y dulzor perfectamente equilibrado.', img:'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=900&h=1000&fit=crop', color:'#6C5CE7', kcal:115, protein:14, sugar:8, tag:'Rico en fibra' },
  { id:'pistache', name:'Pistache Tostado', desc:'Crema de pistache tostada y sal de mar. Intenso, elegante y con trocitos crocantes.', img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=900&h=1000&fit=crop', color:'#7BA05B', kcal:138, protein:15, sugar:7, tag:'Proteína extra' },
  { id:'coco', name:'Coco & Limón', desc:'Coco rallado fresco y ralladura de limón amarillo. Ligero como una nube tropical.', img:'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=900&h=1000&fit=crop', color:'#00A8A8', kcal:110, protein:13, sugar:6, tag:'Bajo en calorías' },
  { id:'choco', name:'Cacao & Avellana', desc:'Cacao 70% y avellanas tostadas. Postre indulgente que también cuida tu intestino.', img:'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=900&h=1000&fit=crop', color:'#8B5A2B', kcal:145, protein:14, sugar:10, tag:'Nuevo' },
];
const TOPPINGS = ['Granola artesanal','Miel de agave','Chía','Nuez pecana','Coco tostado','Frutos rojos extra'];

const TESTIMONIALS = [
  { text:'“El mejor yogurt que he probado en mi vida. Se nota que es artesanal: denso, cremoso y nada empalagoso. Mi desayuno cambió para siempre.”', name:'Valentina R.', role:'Suscriptora desde 2023', img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop' },
  { text:'“Llevo 8 meses con la caja semanal. Llega puntual, fresca y mis hijos pelean por el de fresas. El sabor pistache es otra cosa.”', name:'Mariana G.', role:'Mamá de dos · CDMX', img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop' },
  { text:'“Como nutrióloga, recomiendo pocos yogurts. ALMA es de los únicos con probióticos reales y cero azúcar añadido. Y además sabe increíble.”', name:'Dra. Fernanda L.', role:'Nutrióloga certificada', img:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop' },
];

const FAQS = [
  { q:'¿El yogurt tiene azúcar añadido?', a:'No. El dulzor proviene 100% de la fruta. Sin jarabes, sin miel oculta y sin endulzantes artificiales. Solo 6–11g de azúcar natural por vaso.' },
  { q:'¿Cuánto tarda la entrega?', a:'Pedidos antes de las 6 pm llegan al día siguiente entre 7 y 10 am, con cadena de frío garantizada. Envío gratis desde $499.' },
  { q:'¿Puedo pausar o cancelar mi suscripción?', a:'Sí, cuando quieras desde tu cuenta o por WhatsApp. Sin penalizaciones ni permanencia forzosa.' },
  { q:'¿Cuánto dura en el refrigerador?', a:'48 horas en perfecto estado gracias a nuestro cultivo lento, aunque recomendamos consumirlo en las primeras 24–36h para disfrutar todos los probióticos vivos.' },
  { q:'¿Es apto para intolerantes a la lactosa?', a:'Gran parte de la lactosa se consume durante la fermentación y además añadimos enzima lactasa. La mayoría de personas sensibles lo tolera muy bien.' },
];

/* ============ ESTADO ============ */
let cart = [];           // {name, detail, price, qty}
let boxSize = 6;
let boxFlavors = {};     // id -> n
let selectedToppings = new Set();
let freq = { label:'Única vez', disc:0 };
let currentFlavor = 0;
let testiIdx = 0;

/* ============ SABORES ============ */
function renderFlavorList(){
  document.getElementById('flavorList').innerHTML = FLAVORS.map((f,i)=>`
    <button onclick="selectFlavor(${i})" class="flavor-btn ${i===currentFlavor?'active':''} shrink-0 lg:w-full flex items-center gap-3 bg-white border-2 border-orange-900/10 rounded-2xl px-4 py-3.5 font-bold text-left transition hover:border-ink/40">
      <span class="dot w-4 h-4 rounded-full shrink-0 border-2 border-white shadow" style="background:${f.color}"></span>
      <span class="whitespace-nowrap lg:whitespace-normal">${f.name}</span>
      <span class="ml-auto hidden lg:inline text-xs opacity-60 font-extrabold">${f.kcal} kcal</span>
    </button>`).join('');
}
function selectFlavor(i){
  currentFlavor = i;
  const f = FLAVORS[i];
  renderFlavorList();
  const card = document.getElementById('flavorCard');
  card.innerHTML = `
    <div class="relative h-64 sm:h-full min-h-[260px]">
      <img src="${f.img}" alt="${f.name}" class="absolute inset-0 w-full h-full object-cover pop">
      <span class="absolute top-4 left-4 text-white text-xs font-black px-3 py-1.5 rounded-full shadow" style="background:${f.color}">${f.tag}</span>
    </div>
    <div class="p-7 sm:p-8 pop">
      <h3 class="font-display text-3xl font-black">${f.name}</h3>
      <p class="text-ink/60 leading-relaxed mt-3 font-medium">${f.desc}</p>
      <div class="flex text-amber-500 mt-4 text-sm">★★★★★ <span class="text-ink/50 font-bold ml-2">4.9 · 2,300 reseñas</span></div>
      <div class="grid grid-cols-3 gap-3 mt-6 text-center">
        <div class="bg-cream rounded-2xl py-3"><p class="font-display font-black text-xl">${f.kcal}</p><p class="text-[11px] font-bold text-ink/50">KCAL</p></div>
        <div class="bg-cream rounded-2xl py-3"><p class="font-display font-black text-xl">${f.protein}g</p><p class="text-[11px] font-bold text-ink/50">PROTEÍNA</p></div>
        <div class="bg-cream rounded-2xl py-3"><p class="font-display font-black text-xl">${f.sugar}g</p><p class="text-[11px] font-bold text-ink/50">AZÚCAR*</p></div>
      </div>
      <p class="text-[11px] text-ink/40 font-semibold mt-2">*Azúcar natural de la fruta · 0g añadido</p>
      <div class="flex items-center gap-3 mt-6">
        <button onclick="addSingle('${f.id}')" class="flex-1 bg-berry hover:bg-berryDark text-white font-extrabold py-3.5 rounded-full transition shadow-lg shadow-rose-200">Añadir a la canasta · $49</button>
        <button onclick="document.getElementById('caja').scrollIntoView({behavior:'smooth'})" class="w-12 h-12 rounded-full border-2 border-ink/15 grid place-items-center hover:border-berry hover:text-berry transition" title="Armar caja"><i class="fa-solid fa-box-open"></i></button>
      </div>
    </div>`;
  document.getElementById('heroImg').src = f.img;
  document.getElementById('heroFlavorName').textContent = f.name;
}

/* ============ CONSTRUCTOR ============ */
const unitPrice = () => boxSize === 6 ? 49 : 499/12;
function renderBuilder(){
  document.getElementById('builderList').innerHTML = FLAVORS.map(f=>{
    const n = boxFlavors[f.id]||0;
    return `<div class="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3">
      <span class="w-3.5 h-3.5 rounded-full shrink-0" style="background:${f.color}"></span>
      <span class="font-bold text-sm flex-1 leading-tight">${f.name}</span>
      <div class="flex items-center gap-2">
        <button onclick="changeFlavor('${f.id}',-1)" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 font-black transition ${n===0?'opacity-30':''}">−</button>
        <span class="w-5 text-center font-black">${n}</span>
        <button onclick="changeFlavor('${f.id}',1)" class="w-8 h-8 rounded-full bg-berry hover:bg-berryDark font-black transition">+</button>
      </div></div>`;
  }).join('');
  document.getElementById('toppingsList').innerHTML = TOPPINGS.map(t=>{
    const on = selectedToppings.has(t);
    return `<button onclick="toggleTopping('${t}')" class="px-4 py-2.5 rounded-full font-bold text-sm border-2 transition ${on?'bg-mango text-ink border-mango':'border-white/25 hover:border-white/60'}">${on?'✓ ':''}${t}</button>`;
  }).join('');
  updateBoxSummary();
}
function boxCountFn(){ return Object.values(boxFlavors).reduce((a,b)=>a+b,0); }
function changeFlavor(id, d){
  const total = boxCountFn(), cur = boxFlavors[id]||0;
  if(d>0 && total>=boxSize){ showToast(`Tu caja es de ${boxSize} vasos. Quita uno para añadir otro.`); return; }
  boxFlavors[id] = Math.max(0, cur+d);
  renderBuilder();
}
function toggleTopping(t){ selectedToppings.has(t) ? selectedToppings.delete(t) : selectedToppings.add(t); renderBuilder(); }

function boxPrices(){
  const unit = unitPrice();
  const sub = boxSize*unit + selectedToppings.size*15;
  const disc = sub * freq.disc;
  const total = sub - disc;
  const ship = total===0 ? 0 : (total>=499 ? 0 : 49);
  return { sub, disc, ship, total: total+ship };
}
function updateBoxSummary(){
  const n = boxCountFn(), p = boxPrices(), ready = n===boxSize;
  document.getElementById('boxCount').textContent = n;
  document.getElementById('boxTotalLbl').textContent = boxSize;
  document.getElementById('boxBar').style.width = (n/boxSize*100)+'%';
  const btn = document.getElementById('addBoxBtn');
  btn.disabled = !ready;
  document.getElementById('addBoxLbl').textContent = ready ? 'Añadir caja a la canasta' : `Elige ${boxSize-n} vaso${boxSize-n>1?'s':''} más`;

  const lines = FLAVORS.filter(f=>(boxFlavors[f.id]||0)>0).map(f=>`<div class="flex justify-between"><span><span class="inline-block w-2.5 h-2.5 rounded-full mr-2" style="background:${f.color}"></span>${f.name}</span><span class="font-bold text-ink">× ${boxFlavors[f.id]}</span></div>`).join('');
  document.getElementById('boxSummary').innerHTML = (lines || '<p class="text-ink/40">Aún no elegiste sabores.<br>Usa los botones + para armar tu caja.</p>')
    + (selectedToppings.size ? `<div class="pt-2 text-xs"><span class="font-black text-ink">Toppings:</span> ${[...selectedToppings].join(', ')}</div>` : '')
    + `<div class="pt-1 text-xs text-ink/50">Frecuencia: <span class="font-bold text-ink">${freq.label}</span> · Caja de ${boxSize}</div>`;

  document.getElementById('subTotal').textContent = '$'+Math.round(p.sub).toLocaleString('es-MX');
  document.getElementById('discTotal').textContent = '−$'+Math.round(p.disc).toLocaleString('es-MX');
  document.getElementById('shipTotal').innerHTML = n===0 ? '—' : (p.ship===0 ? '<span class="text-pistachio font-bold">GRATIS</span>' : '$'+p.ship);
  document.getElementById('grandTotal').textContent = '$'+Math.round(p.total).toLocaleString('es-MX');
}

document.querySelectorAll('.size-btn').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.size-btn').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  boxSize = +b.dataset.size;
  // si se pasa del nuevo tamaño, recortar
  let excess = boxCountFn()-boxSize;
  for(const id in boxFlavors){ while(excess>0 && boxFlavors[id]>0){ boxFlavors[id]--; excess--; } }
  renderBuilder();
});
document.querySelectorAll('.freq-btn').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.freq-btn').forEach(x=>{ x.classList.remove('bg-berry'); x.classList.add('bg-white/10'); });
  b.classList.add('bg-berry'); b.classList.remove('bg-white/10');
  freq = { label:b.dataset.freq, disc:+b.dataset.disc };
  updateBoxSummary();
});

/* ============ CARRITO ============ */
function addSingle(id){
  const f = FLAVORS.find(x=>x.id===id);
  pushCart({ name:f.name, detail:'Vaso individual 150g', price:49 });
  showToast(`✓ ${f.name} añadido a tu canasta`);
}
function addBoxToCart(){
  if(boxCountFn()!==boxSize) return;
  const p = boxPrices();
  const detail = `${boxSize} vasos · ${freq.label}` + (selectedToppings.size?` · ${[...selectedToppings].join(', ')}`:'');
  pushCart({ name:'Caja ALMA personalizada', detail, price:Math.round(p.total) });
  toggleCart(true);
}
function pushCart(item){
  const found = cart.find(c=>c.name===item.name && c.detail===item.detail);
  if(found) found.qty++; else cart.push({...item, qty:1});
  renderCart();
}
function cartQty(){ return cart.reduce((a,c)=>a+c.qty,0); }
function cartSum(){ return cart.reduce((a,c)=>a+c.price*c.qty,0); }
function renderCart(){
  const q = cartQty(), badge = document.getElementById('cartBadge');
  badge.textContent = q; badge.classList.toggle('hidden', q===0);
  document.getElementById('cartQtyLbl').textContent = q?`(${q})`:'';
  document.getElementById('cartItems').innerHTML = cart.length ? cart.map((c,i)=>`
    <div class="bg-white rounded-2xl border border-orange-900/10 p-4 flex gap-3 items-center pop">
      <span class="w-11 h-11 rounded-xl bg-blush grid place-items-center text-berry shrink-0"><i class="fa-solid fa-spoon"></i></span>
      <div class="flex-1 min-w-0">
        <p class="font-extrabold text-sm leading-tight">${c.name}</p>
        <p class="text-xs text-ink/50 font-medium truncate">${c.detail}</p>
        <p class="text-sm font-black text-berry mt-0.5">$${(c.price*c.qty).toLocaleString('es-MX')}</p>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button onclick="changeQty(${i},-1)" class="w-8 h-8 rounded-full bg-cream font-black">−</button>
        <span class="w-5 text-center font-black text-sm">${c.qty}</span>
        <button onclick="changeQty(${i},1)" class="w-8 h-8 rounded-full bg-cream font-black">+</button>
      </div>
    </div>`).join('')
  : `<div class="text-center py-16"><span class="text-6xl">🥛</span><p class="font-display text-2xl font-black mt-4">Tu canasta está vacía</p><p class="text-ink/50 font-medium text-sm mt-1">Arma tu caja o añade un sabor para empezar.</p><button onclick="toggleCart(false);document.getElementById('caja').scrollIntoView({behavior:'smooth'})" class="mt-5 bg-ink text-white font-bold px-6 py-3 rounded-full text-sm">Armar mi caja</button></div>`;
  const total = cartSum(), ship = total===0?0:(total>=499?0:49);
  document.getElementById('cartTotal').textContent = '$'+(total+ship).toLocaleString('es-MX') + (total>0&&ship>0 ? ' <span class="text-xs font-bold text-ink/50">(+$49 envío)</span>' : '');
  document.getElementById('checkoutBtn').disabled = cart.length===0;
  document.getElementById('checkoutBtn').textContent = cart.length ? 'Finalizar compra · $'+(total+ship).toLocaleString('es-MX') : 'Tu canasta está vacía';
}
function changeQty(i,d){ cart[i].qty+=d; if(cart[i].qty<=0) cart.splice(i,1); renderCart(); }
function toggleCart(open){
  document.getElementById('cartDrawer').style.transform = open?'translateX(0)':'translateX(100%)';
  document.getElementById('cartOverlay').classList.toggle('hidden', !open);
  document.body.style.overflow = open?'hidden':'';
}
function checkout(){
  const total = document.getElementById('cartTotal').textContent;
  cart = []; renderCart(); toggleCart(false);
  showToast(`🎉 ¡Pedido confirmado por ${total}! Llega mañana entre 7–10 am.`);
}

/* ============ TESTIMONIOS ============ */
function renderTesti(){
  const t = TESTIMONIALS[testiIdx];
  document.getElementById('testimonial').innerHTML = `
    <div class="text-amber-500 text-lg pop">★★★★★</div>
    <p class="font-display text-2xl sm:text-[28px] leading-snug font-semibold mt-4 pop">${t.text}</p>
    <div class="flex items-center gap-3 mt-7 pop">
      <img src="${t.img}" class="w-14 h-14 rounded-full object-cover border-2 border-blush" alt="${t.name}">
      <div class="text-left"><p class="font-extrabold">${t.name}</p><p class="text-sm text-ink/50 font-semibold">${t.role}</p></div>
    </div>`;
  document.getElementById('testiDots').innerHTML = TESTIMONIALS.map((_,i)=>`<button onclick="testiIdx=${i};renderTesti()" class="h-2.5 rounded-full transition-all ${i===testiIdx?'w-8 bg-berry':'w-2.5 bg-ink/20'}"></button>`).join('');
}
function moveTesti(d){ testiIdx = (testiIdx+d+TESTIMONIALS.length)%TESTIMONIALS.length; renderTesti(); }
setInterval(()=>moveTesti(1), 6000);

/* ============ FAQ ============ */
document.getElementById('faqList').innerHTML = FAQS.map((f,i)=>`
  <div class="faq-item bg-white border border-orange-900/10 rounded-2xl overflow-hidden">
    <button onclick="this.parentElement.classList.toggle('open')" class="w-full flex items-center justify-between gap-4 px-5 py-4 font-extrabold text-left">
      ${f.q}<span class="faq-icon w-8 h-8 rounded-full bg-rose-100 text-berry grid place-items-center shrink-0 text-lg font-black">+</span>
    </button>
    <div class="faq-body"><p class="px-5 pb-5 text-ink/60 font-medium leading-relaxed text-[15px]">${f.a}</p></div>
  </div>`).join('');

/* ============ HELPERS ============ */
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.remove('hidden'); t.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ t.classList.add('hidden'); t.classList.remove('flex'); }, 3400);
}
function copyCode(){
  navigator.clipboard?.writeText('HOLAALMA');
  document.getElementById('copyMsg').classList.remove('hidden');
  showToast('✓ Código HOLAALMA copiado (−20% en tu primera caja)');
  setTimeout(()=>document.getElementById('copyMsg').classList.add('hidden'), 2500);
}
function subscribe(e){
  e.preventDefault();
  document.getElementById('subMsg').classList.remove('hidden');
  showToast('✓ Suscripción registrada. ¡Revisa tu correo!');
  document.getElementById('emailInput').value='';
}
document.getElementById('menuBtn').onclick = ()=>document.getElementById('mobileMenu').classList.toggle('hidden');
document.querySelectorAll('#mobileMenu a').forEach(a=>a.onclick=()=>document.getElementById('mobileMenu').classList.add('hidden'));

/* contadores + reveal */
const io = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  e.target.classList.add('visible');
  e.target.querySelectorAll('[data-count]').forEach(el=>{
    if(el.dataset.done) return; el.dataset.done=1;
    const target = +el.dataset.count, t0 = performance.now();
    (function tick(t){ const p = Math.min((t-t0)/1400,1); el.textContent = Math.round(target*(1-Math.pow(1-p,3))).toLocaleString('es-MX'); if(p<1) requestAnimationFrame(tick); })(t0);
  });
  io.unobserve(e.target);
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* init */
selectFlavor(0);
renderBuilder();
renderCart();
renderTesti();

