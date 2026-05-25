import { useState, useMemo } from "react";
import {
  ShoppingCart, Heart, Search, X, Plus, Minus,
  Star, ArrowRight, Sun, Moon, Package,
  TrendingUp, Users, BarChart2, LogOut, Edit, Trash2
} from "lucide-react";

// ══════════════════════════════════════════════════
// CONFIGURATION
// ══════════════════════════════════════════════════
const WA_NUMBER = "59177777777"; // ← Cambia por tu número
const ADMIN_PASS = "zapatos2024";

// ══════════════════════════════════════════════════
// PRODUCT DATA
// ══════════════════════════════════════════════════
const ALL_PRODUCTS = [
  { id:1,  name:"Air Max 270",      brand:"Nike",       price:850,  orig:1150, cat:"sneakers", gender:"unisex", sizes:[36,37,38,39,40,41,42,43,44], colors:["Negro","Blanco","Rojo"],      stock:12, isNew:true,  feat:true,  rating:4.8, reviews:124, desc:"Unidad Air más grande de Nike. Día completo de comodidad garantizada.", cardBg:"#0d0d0d", accent:"#FF4500" },
  { id:2,  name:"Ultraboost 22",    brand:"Adidas",     price:920,  orig:1100, cat:"running",  gender:"hombre", sizes:[40,41,42,43,44,45],           colors:["Gris","Negro","Azul"],       stock:8,  isNew:false, feat:true,  rating:4.9, reviews:89,  desc:"Energía de retorno sin igual con tecnología Boost para tus carreras.", cardBg:"#050514", accent:"#00C4FF" },
  { id:3,  name:"Jordan 1 Retro",   brand:"Nike",       price:1200, orig:1500, cat:"sneakers", gender:"hombre", sizes:[39,40,41,42,43,44],           colors:["Rojo/Negro","Blanco"],       stock:5,  isNew:true,  feat:true,  rating:4.9, reviews:210, desc:"Ícono atemporal que redefinió el baloncesto y la cultura urbana.", cardBg:"#180000", accent:"#FF2222" },
  { id:4,  name:"Chuck Taylor",     brand:"Converse",   price:350,  orig:420,  cat:"casual",   gender:"unisex", sizes:[35,36,37,38,39,40,41,42,43], colors:["Negro","Blanco","Rojo"],      stock:20, isNew:false, feat:true,  rating:4.6, reviews:345, desc:"El clásico eterno que nunca pasa de moda. Lona premium y suela icónica.", cardBg:"#111111", accent:"#FFFFFF" },
  { id:5,  name:"RS-X Toys",        brand:"Puma",       price:580,  orig:720,  cat:"sneakers", gender:"unisex", sizes:[36,37,38,39,40,41,42,43], colors:["Blanco/Azul","Negro"],         stock:15, isNew:false, feat:false, rating:4.5, reviews:67,  desc:"Diseño retro-futurista con suela chunky para máximo impacto visual.", cardBg:"#020814", accent:"#4DAFFF" },
  { id:6,  name:"Old Skool",        brand:"Vans",       price:380,  orig:450,  cat:"casual",   gender:"unisex", sizes:[35,36,37,38,39,40,41,42,43,44], colors:["Negro/Blanco","Azul"],    stock:18, isNew:false, feat:false, rating:4.7, reviews:289, desc:"El skate shoe original con la icónica franja lateral DuraForce.", cardBg:"#0a0a0a", accent:"#DDDDDD" },
  { id:7,  name:"574 Core",         brand:"New Balance",price:640,  orig:780,  cat:"casual",   gender:"unisex", sizes:[37,38,39,40,41,42,43,44,45], colors:["Gris","Navy","Verde"],        stock:10, isNew:false, feat:false, rating:4.6, reviews:156, desc:"Comodidad clásica con tecnología ENCAP en el talón para soporte superior.", cardBg:"#050d05", accent:"#88CC44" },
  { id:8,  name:"Club C 85",        brand:"Reebok",     price:420,  orig:520,  cat:"casual",   gender:"mujer",  sizes:[35,36,37,38,39,40,41],       colors:["Blanco","Rosa","Crema"],     stock:14, isNew:false, feat:false, rating:4.5, reviews:98,  desc:"Clásico del tenis convertido en ícono de moda femenina.", cardBg:"#160510", accent:"#FF88BB" },
  { id:9,  name:"Air Force 1",      brand:"Nike",       price:780,  orig:950,  cat:"sneakers", gender:"unisex", sizes:[36,37,38,39,40,41,42,43,44,45], colors:["Blanco","Negro","Multi"],  stock:22, isNew:false, feat:false, rating:4.8, reviews:456, desc:"El original. Símbolo definitivo del streetwear mundial.", cardBg:"#111111", accent:"#FF6600" },
  { id:10, name:"Gel-Kayano 29",    brand:"Asics",      price:890,  orig:1050, cat:"running",  gender:"hombre", sizes:[40,41,42,43,44,45],           colors:["Negro","Azul","Verde Lima"],stock:7,  isNew:true,  feat:false, rating:4.8, reviews:73,  desc:"Máxima estabilidad y amortiguación GEL para largas distancias.", cardBg:"#020a10", accent:"#00FF88" },
  { id:11, name:"Suede Classic",    brand:"Puma",       price:420,  orig:500,  cat:"casual",   gender:"unisex", sizes:[36,37,38,39,40,41,42,43], colors:["Azul Marino","Verde","Rojo"],   stock:16, isNew:false, feat:false, rating:4.4, reviews:134, desc:"El ícono del streetwear con 50 años de historia en gamuza premium.", cardBg:"#05050f", accent:"#8855FF" },
  { id:12, name:"Forum Low",        brand:"Adidas",     price:560,  orig:680,  cat:"sneakers", gender:"mujer",  sizes:[35,36,37,38,39,40,41,42], colors:["Blanco","Negro/Dorado"],       stock:9,  isNew:true,  feat:false, rating:4.7, reviews:87,  desc:"Estilo baloncesto retro con el icónico velcro lateral en cuero premium.", cardBg:"#1a1400", accent:"#FFCC00" },
];

const BRANDS = [...new Set(ALL_PRODUCTS.map(p => p.brand))];
const FEATURED = ALL_PRODUCTS.filter(p => p.feat);
const NEW_ITEMS = ALL_PRODUCTS.filter(p => p.isNew);

const CATS  = [{ id:"all",label:"Todos" },{ id:"sneakers",label:"Sneakers" },{ id:"running",label:"Running" },{ id:"casual",label:"Casual" }];
const GENDR = [{ id:"all",label:"Todos" },{ id:"hombre",label:"Hombre" },{ id:"mujer",label:"Mujer" },{ id:"unisex",label:"Unisex" }];

// ══════════════════════════════════════════════════
// SHOE SVG ILLUSTRATION
// ══════════════════════════════════════════════════
function ShoeSVG({ accent, size = "md" }) {
  const w = size === "lg" ? 320 : size === "sm" ? 100 : 180;
  const h = size === "lg" ? 190 : size === "sm" ? 65 : 110;
  return (
    <svg viewBox="0 0 320 190" width={w} height={h} aria-hidden="true">
      <defs>
        <radialGradient id={`rg${accent.replace("#","")}`} cx="50%" cy="70%" r="55%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35"/>
          <stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="168" rx="148" ry="26" fill={`url(#rg${accent.replace("#","")})`}/>
      <ellipse cx="160" cy="174" rx="130" ry="14" fill={accent} opacity="0.12"/>
      <path d="M30 148 Q55 108 120 92 Q162 78 200 84 Q242 90 272 114 Q294 132 296 150 Q298 163 278 168 L52 170 Q30 170 30 148Z" fill={accent} opacity="0.82"/>
      <path d="M30 148 Q55 108 120 92 Q134 86 148 85 L156 90 Q142 100 128 112 Q98 134 50 152Z" fill={accent} opacity="0.35"/>
      <path d="M156 90 Q178 72 218 66 Q256 60 278 78 Q293 90 298 110 Q282 96 252 92 Q222 88 198 96Z" fill="rgba(255,255,255,0.44)"/>
      <path d="M176 84 Q190 76 208 74" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M156 96 Q170 90 188 92" stroke="rgba(255,255,255,0.18)" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

// ══════════════════════════════════════════════════
// STAR RATING
// ══════════════════════════════════════════════════
function Stars({ rating, size = 12 }) {
  return (
    <span style={{ display:"inline-flex", gap:2 }}>
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={size} fill={i <= Math.round(rating) ? "#FFB800" : "none"} color="#FFB800" strokeWidth={1.5}/>
      ))}
    </span>
  );
}

// ══════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════
export default function ZapatillasBol() {
  const [page, setPage] = useState("home");
  const [dark, setDark] = useState(true);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [filters, setFilters] = useState({ cat:"all", gender:"all", brand:"all", maxPrice:2000 });
  const [notification, setNotification] = useState(null);
  const [order, setOrder] = useState({ name:"", phone:"", address:"", city:"", ref:"" });
  // Admin
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [adminTab, setAdminTab] = useState("dashboard");

  // ─── THEME ─────────────────────────────────────
  const T = {
    bg:      dark ? "#080808" : "#ffffff",
    surf:    dark ? "#111111" : "#f6f6f6",
    card:    dark ? "#161616" : "#ffffff",
    border:  dark ? "#242424" : "#e8e8e8",
    text:    dark ? "#f5f5f5" : "#0a0a0a",
    muted:   dark ? "#777777" : "#888888",
    acc:     "#FF4500",
    green:   "#25D366",
  };

  // ─── CART UTILS ────────────────────────────────
  const cartCount = cart.reduce((s,i) => s+i.qty, 0);
  const cartTotal = cart.reduce((s,i) => s+i.price*i.qty, 0);

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2600);
  };

  const addToCart = (product, size) => {
    if (!size) { notify("⚠️ Selecciona una talla primero"); return; }
    if (product.stock === 0) return;
    const key = `${product.id}|${size}`;
    setCart(prev => {
      const ex = prev.find(i => i.key === key);
      if (ex) return prev.map(i => i.key===key ? {...i, qty:i.qty+1} : i);
      return [...prev, { key, product, size, price:product.price, qty:1 }];
    });
    notify(`✓ ${product.name} agregado`);
    setCartOpen(true);
  };

  const removeFromCart = (key) => setCart(p => p.filter(i => i.key!==key));
  const updateQty = (key, d) => setCart(p => p.map(i => i.key===key ? {...i, qty:Math.max(0,i.qty+d)} : i).filter(i => i.qty>0));

  const toggleWish = (product) => setWishlist(p =>
    p.find(w => w.id===product.id) ? p.filter(w => w.id!==product.id) : [...p, product]
  );

  const openDetail = (product) => {
    setSelectedProduct(product);
    setSelectedSize(null);
    setPage("detail");
    window.scrollTo(0,0);
  };

  const sendWhatsApp = () => {
    const { name, phone, address, city, ref } = order;
    if (!name||!phone||!address||!city) { notify("⚠️ Completa todos los campos obligatorios"); return; }
    if (cart.length===0) { notify("⚠️ Tu carrito está vacío"); return; }
    const lines = cart.map(i => `  • ${i.product.brand} ${i.product.name} (T.${i.size}) x${i.qty} — Bs. ${(i.price*i.qty).toLocaleString()}`).join("\n");
    const msg = `🛍️ *PEDIDO — ZAPATILLASBOL*\n\n👤 *Cliente:* ${name}\n📱 *Teléfono:* ${phone}\n📍 *Dirección:* ${address}\n🏙️ *Ciudad:* ${city}${ref ? `\n🗺️ *Referencia:* ${ref}` : ""}\n\n*PRODUCTOS:*\n${lines}\n\n💰 *TOTAL: Bs. ${cartTotal.toLocaleString()}*\n\n_Pedido enviado desde zapatillasbol.com_`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`);
  };

  // ─── FILTERED PRODUCTS ─────────────────────────
  const filtered = useMemo(() => ALL_PRODUCTS.filter(p => {
    if (filters.cat!=="all" && p.cat!==filters.cat) return false;
    if (filters.gender!=="all" && p.gender!==filters.gender && p.gender!=="unisex") return false;
    if (filters.brand!=="all" && p.brand!==filters.brand) return false;
    if (p.price>filters.maxPrice) return false;
    if (searchQuery && !`${p.name} ${p.brand} ${p.cat}`.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  }), [filters, searchQuery]);

  // ─── SHARED STYLES ─────────────────────────────
  const btn = {
    acc: { background:T.acc, color:"#fff", border:"none", padding:"13px 32px", fontSize:12, fontWeight:800, letterSpacing:"0.12em", textTransform:"uppercase", cursor:"pointer", transition:"opacity 0.2s" },
    out: { background:"transparent", border:`1px solid ${T.border}`, color:T.text, padding:"11px 28px", fontSize:12, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", cursor:"pointer", transition:"all 0.2s" },
    icon: { background:"none", border:"none", cursor:"pointer", color:T.text, padding:8, display:"flex", alignItems:"center", justifyContent:"center", transition:"opacity 0.2s" },
    wa: { background:"#25D366", color:"#fff", border:"none", padding:"14px", fontSize:13, fontWeight:800, letterSpacing:"0.08em", textTransform:"uppercase", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:10, width:"100%" },
  };

  // ══════════════════════════════════════════════════
  // PRODUCT CARD
  // ══════════════════════════════════════════════════
  function ProductCard({ product }) {
    const [hov, setHov] = useState(false);
    const inWish = wishlist.find(w => w.id===product.id);
    const disc = product.orig > product.price ? Math.round((1-product.price/product.orig)*100) : 0;

    return (
      <div
        onClick={() => openDetail(product)}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{ background:product.cardBg, cursor:"pointer", position:"relative", overflow:"hidden",
          transform: hov ? "translateY(-6px)" : "none",
          transition:"transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s",
          boxShadow: hov ? "0 24px 48px rgba(0,0,0,0.6)" : "0 4px 20px rgba(0,0,0,0.4)" }}
      >
        {/* Image area */}
        <div style={{ height:200, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", padding:24 }}>
          <div style={{ transform: hov ? "scale(1.06) rotate(-2deg)" : "scale(1) rotate(0deg)", transition:"transform 0.35s ease" }}>
            <ShoeSVG accent={product.accent}/>
          </div>

          {/* Badges */}
          <div style={{ position:"absolute", top:10, left:10, display:"flex", flexDirection:"column", gap:4 }}>
            {product.isNew && <span style={{ background:T.acc, color:"#fff", fontSize:9, fontWeight:800, letterSpacing:"0.12em", padding:"3px 8px" }}>NUEVO</span>}
            {disc>0 && <span style={{ background:"#222", color:"#fff", fontSize:9, fontWeight:800, padding:"3px 8px" }}>-{disc}%</span>}
          </div>

          {/* Wishlist btn */}
          <button onClick={e => { e.stopPropagation(); toggleWish(product); }} style={{ position:"absolute", top:8, right:8, background:"rgba(0,0,0,0.55)", border:"none", width:32, height:32, borderRadius:"50%", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Heart size={15} fill={inWish ? T.acc : "none"} color={inWish ? T.acc : "#fff"} strokeWidth={2}/>
          </button>

          {/* Stock overlay */}
          {product.stock===0 && (
            <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.72)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ color:"#fff", fontWeight:800, letterSpacing:"0.15em", fontSize:13 }}>AGOTADO</span>
            </div>
          )}
          {product.stock>0 && product.stock<=5 && (
            <div style={{ position:"absolute", bottom:8, left:8, background:"rgba(255,140,0,0.92)", color:"#fff", fontSize:9, fontWeight:800, padding:"2px 8px", letterSpacing:"0.08em" }}>
              ÚLTIMAS {product.stock}
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding:"14px 16px 18px", borderTop:`1px solid rgba(255,255,255,0.06)` }}>
          <div style={{ fontSize:9, color:product.accent, fontWeight:800, letterSpacing:"0.18em", marginBottom:3 }}>{product.brand.toUpperCase()}</div>
          <div style={{ fontSize:14, fontWeight:800, color:"#f5f5f5", marginBottom:5, lineHeight:1.2 }}>{product.name}</div>
          <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:8 }}>
            <Stars rating={product.rating} size={11}/>
            <span style={{ fontSize:10, color:"rgba(255,255,255,0.4)" }}>({product.reviews})</span>
          </div>
          <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
            <span style={{ fontSize:17, fontWeight:900, color:"#f5f5f5" }}>Bs. {product.price.toLocaleString()}</span>
            {disc>0 && <span style={{ fontSize:12, color:"rgba(255,255,255,0.35)", textDecoration:"line-through" }}>Bs. {product.orig}</span>}
          </div>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════
  // HOME PAGE
  // ══════════════════════════════════════════════════
  function HomePage() {
    return (
      <div>
        {/* HERO */}
        <div style={{ position:"relative", background:"linear-gradient(135deg, #000 0%, #0f0500 60%, #000 100%)", minHeight:580, display:"flex", alignItems:"center", overflow:"hidden" }}>
          {/* Giant BG text */}
          <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", pointerEvents:"none" }}>
            <span style={{ fontSize:320, fontWeight:900, color:"rgba(255,69,0,0.04)", letterSpacing:-30, fontFamily:"'Arial Black',Impact,sans-serif", lineHeight:1, userSelect:"none" }}>SOLE</span>
          </div>

          {/* Hero text */}
          <div style={{ position:"relative", zIndex:2, padding:"60px 80px", maxWidth:680 }}>
            <div style={{ fontSize:10, color:T.acc, fontWeight:800, letterSpacing:"0.25em", marginBottom:16 }}>NUEVA COLECCIÓN 2025</div>
            <h1 style={{ fontSize:80, fontWeight:900, lineHeight:0.92, margin:"0 0 28px", fontFamily:"'Arial Black',Impact,sans-serif", letterSpacing:-3 }}>
              MUEVE<br/>TU<br/><span style={{ color:T.acc }}>MUNDO</span>
            </h1>
            <p style={{ fontSize:15, color:"rgba(255,255,255,0.55)", maxWidth:420, lineHeight:1.75, marginBottom:36 }}>
              Las últimas tendencias en calzado deportivo y urbano. Encuentra tu par perfecto entre las mejores marcas.
            </p>
            <div style={{ display:"flex", gap:14 }}>
              <button onClick={() => setPage("catalog")} style={{ ...btn.acc, padding:"17px 44px", fontSize:13 }}>VER COLECCIÓN</button>
              <button style={{ ...btn.out, padding:"17px 44px", fontSize:13, border:"1px solid rgba(255,255,255,0.25)", color:"#fff" }}>NOVEDADES</button>
            </div>
          </div>

          {/* Hero shoe */}
          <div style={{ position:"absolute", right:80, top:"50%", transform:"translateY(-52%)", opacity:0.9 }}>
            <ShoeSVG accent="#FF4500" size="lg"/>
          </div>
        </div>

        {/* STATS BAR */}
        <div style={{ background: dark?"#101010":"#f0f0f0", padding:"22px 80px", display:"grid", gridTemplateColumns:"repeat(4,1fr)", borderBottom:`1px solid ${T.border}` }}>
          {[["12+","Marcas Premium"],["500+","Modelos"],["5000+","Clientes"],["24h","Entrega Express"]].map(([n,l]) => (
            <div key={l} style={{ textAlign:"center", padding:"4px 0" }}>
              <div style={{ fontSize:26, fontWeight:900, color:T.acc }}>{n}</div>
              <div style={{ fontSize:11, color:T.muted, letterSpacing:"0.06em" }}>{l}</div>
            </div>
          ))}
        </div>

        {/* CATEGORIES */}
        <div style={{ padding:"64px 80px" }}>
          <div style={{ marginBottom:36 }}>
            <div style={{ fontSize:10, color:T.acc, fontWeight:800, letterSpacing:"0.22em", marginBottom:8 }}>EXPLORA</div>
            <h2 style={{ fontSize:42, fontWeight:900, margin:0, letterSpacing:-1.5 }}>CATEGORÍAS</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
            {[
              { label:"Sneakers", sub:"152 productos", bg:"#100800", acc:"#FF4500", emoji:"👟" },
              { label:"Running",  sub:"89 productos",  bg:"#001408", acc:"#00FF88", emoji:"🏃" },
              { label:"Casual",   sub:"203 productos", bg:"#000a18", acc:"#00C4FF", emoji:"✌️" },
              { label:"Elegante", sub:"47 productos",  bg:"#0e0018", acc:"#CC44FF", emoji:"👔" },
            ].map(c => (
              <div key={c.label}
                onClick={() => { setFilters(f=>({...f,cat:c.label.toLowerCase()})); setPage("catalog"); }}
                style={{ background:c.bg, padding:"28px 24px", cursor:"pointer", position:"relative", overflow:"hidden",
                  transition:"transform 0.2s", border:`1px solid rgba(255,255,255,0.04)` }}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"}
                onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
              >
                <div style={{ fontSize:36, marginBottom:10 }}>{c.emoji}</div>
                <div style={{ fontSize:17, fontWeight:800, color:"#f5f5f5", marginBottom:4 }}>{c.label}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.4)" }}>{c.sub}</div>
                <div style={{ position:"absolute", bottom:-20, right:-20, width:80, height:80, borderRadius:"50%", background:c.acc, opacity:0.08 }}/>
                <div style={{ position:"absolute", bottom:14, right:14 }}><ArrowRight size={18} color={c.acc}/></div>
              </div>
            ))}
          </div>
        </div>

        {/* FEATURED */}
        <div style={{ padding:"0 80px 64px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:36 }}>
            <div>
              <div style={{ fontSize:10, color:T.acc, fontWeight:800, letterSpacing:"0.22em", marginBottom:8 }}>TOP PICKS</div>
              <h2 style={{ fontSize:42, fontWeight:900, margin:0, letterSpacing:-1.5 }}>DESTACADOS</h2>
            </div>
            <button onClick={() => setPage("catalog")} style={{ ...btn.out, display:"flex", alignItems:"center", gap:8 }}>VER TODO <ArrowRight size={13}/></button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
            {FEATURED.map(p => <ProductCard key={p.id} product={p}/>)}
          </div>
        </div>

        {/* PROMO BANNER */}
        <div style={{ margin:"0 80px 64px", background:"linear-gradient(90deg, #FF4500 0%, #FF0070 100%)", padding:"44px 56px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.65)", fontWeight:800, letterSpacing:"0.22em", marginBottom:8 }}>OFERTA LIMITADA</div>
            <h3 style={{ fontSize:38, fontWeight:900, color:"#fff", margin:"0 0 6px", letterSpacing:-1 }}>HASTA 30% OFF</h3>
            <p style={{ color:"rgba(255,255,255,0.75)", margin:0, fontSize:15 }}>En selección de temporada — solo por tiempo limitado</p>
          </div>
          <button onClick={() => setPage("catalog")} style={{ background:"#fff", color:T.acc, border:"none", padding:"16px 44px", fontSize:13, fontWeight:900, letterSpacing:"0.1em", textTransform:"uppercase", cursor:"pointer", whiteSpace:"nowrap" }}>
            COMPRAR AHORA
          </button>
        </div>

        {/* NEW ARRIVALS */}
        <div style={{ padding:"0 80px 64px" }}>
          <div style={{ marginBottom:36 }}>
            <div style={{ fontSize:10, color:T.acc, fontWeight:800, letterSpacing:"0.22em", marginBottom:8 }}>RECIÉN LLEGADOS</div>
            <h2 style={{ fontSize:42, fontWeight:900, margin:0, letterSpacing:-1.5 }}>NUEVOS INGRESOS</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
            {NEW_ITEMS.map(p => <ProductCard key={p.id} product={p}/>)}
          </div>
        </div>

        {/* TESTIMONIALS */}
        <div style={{ padding:"64px 80px", background: dark?"#101010":"#f5f5f5" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <div style={{ fontSize:10, color:T.acc, fontWeight:800, letterSpacing:"0.22em", marginBottom:8 }}>OPINIONES</div>
            <h2 style={{ fontSize:42, fontWeight:900, margin:0, letterSpacing:-1.5 }}>LO QUE DICEN</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {[
              { name:"Carlos M.", city:"Santa Cruz", rating:5, text:"Excelente calidad y llegaron muy rápido. Las Nike Air Max son increíbles, exactamente como en las fotos. Volveré a comprar sin duda." },
              { name:"María L.", city:"Cochabamba", rating:5, text:"Pedí por WhatsApp y fue súper fácil. Las zapatillas son auténticas y el trato muy amable y rápido. 100% recomendado." },
              { name:"Roberto K.", city:"La Paz", rating:4, text:"Buena variedad de marcas y tallas. Muy satisfecho con mis Adidas Ultraboost. Calidad premium a buen precio." },
            ].map(t => (
              <div key={t.name} style={{ background:T.card, border:`1px solid ${T.border}`, padding:"24px" }}>
                <div style={{ marginBottom:14 }}><Stars rating={t.rating} size={15}/></div>
                <p style={{ color:T.muted, lineHeight:1.75, marginBottom:18, fontSize:14 }}>"{t.text}"</p>
                <div style={{ fontWeight:800, fontSize:13 }}>{t.name}</div>
                <div style={{ fontSize:11, color:T.muted }}>{t.city}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <footer style={{ background:"#000", padding:"56px 80px 28px", borderTop:"1px solid #1a1a1a" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:48, marginBottom:48 }}>
            <div>
              <div style={{ fontSize:20, fontWeight:900, letterSpacing:-0.5, marginBottom:14 }}>ZAPATILLAS<span style={{ color:T.acc }}>BOL</span></div>
              <p style={{ color:"#666", fontSize:13, lineHeight:1.75, maxWidth:280 }}>Tu tienda de calzado premium en Bolivia. Las mejores marcas internacionales al mejor precio.</p>
            </div>
            {[
              { title:"TIENDA",   links:["Catálogo","Ofertas","Novedades","Marcas"] },
              { title:"AYUDA",    links:["Guía de Tallas","Envíos","Devoluciones","FAQ"] },
              { title:"CONTACTO", links:["WhatsApp","Instagram","Facebook","Email"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize:10, fontWeight:800, letterSpacing:"0.18em", color:"#f5f5f5", marginBottom:16 }}>{col.title}</div>
                {col.links.map(l => <div key={l} style={{ color:"#555", fontSize:13, marginBottom:9, cursor:"pointer" }}>{l}</div>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop:"1px solid #1a1a1a", paddingTop:20, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontSize:11, color:"#444" }}>© 2025 ZapatillasBol. Todos los derechos reservados.</div>
            <div style={{ fontSize:11, color:"#444" }}>Hecho con ❤️ en Bolivia 🇧🇴</div>
          </div>
        </footer>
      </div>
    );
  }

  // ══════════════════════════════════════════════════
  // CATALOG PAGE
  // ══════════════════════════════════════════════════
  function CatalogPage() {
    return (
      <div style={{ display:"flex", minHeight:"calc(100vh - 64px)" }}>
        {/* Sidebar */}
        <aside style={{ width:250, flexShrink:0, padding:"32px 24px", borderRight:`1px solid ${T.border}`, background: dark?"#0c0c0c":"#fafafa" }}>
          <div style={{ fontSize:10, fontWeight:800, letterSpacing:"0.2em", marginBottom:28, color:T.muted }}>FILTROS</div>

          {/* Category */}
          <FilterGroup label="CATEGORÍA">
            {CATS.map(c => (
              <FilterRow key={c.id} label={c.label} active={filters.cat===c.id} onClick={() => setFilters(f=>({...f,cat:c.id}))} accent={T.acc} border={T.border} text={T.text}/>
            ))}
          </FilterGroup>

          {/* Gender */}
          <FilterGroup label="GÉNERO">
            {GENDR.map(g => (
              <FilterRow key={g.id} label={g.label} active={filters.gender===g.id} onClick={() => setFilters(f=>({...f,gender:g.id}))} accent={T.acc} border={T.border} text={T.text}/>
            ))}
          </FilterGroup>

          {/* Brand */}
          <FilterGroup label="MARCA">
            <FilterRow label="Todas" active={filters.brand==="all"} onClick={() => setFilters(f=>({...f,brand:"all"}))} accent={T.acc} border={T.border} text={T.text}/>
            {BRANDS.map(b => (
              <FilterRow key={b} label={b} active={filters.brand===b} onClick={() => setFilters(f=>({...f,brand:b}))} accent={T.acc} border={T.border} text={T.text}/>
            ))}
          </FilterGroup>

          {/* Price */}
          <div style={{ marginBottom:32 }}>
            <div style={{ fontSize:9, fontWeight:800, letterSpacing:"0.18em", color:T.muted, marginBottom:14 }}>PRECIO MÁXIMO</div>
            <div style={{ fontSize:22, fontWeight:900, color:T.acc, marginBottom:10 }}>Bs. {filters.maxPrice}</div>
            <input type="range" min={200} max={2000} step={50} value={filters.maxPrice}
              onChange={e => setFilters(f=>({...f,maxPrice:+e.target.value}))}
              style={{ width:"100%", accentColor:T.acc }}/>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:T.muted, marginTop:5 }}>
              <span>Bs. 200</span><span>Bs. 2000</span>
            </div>
          </div>

          <button onClick={() => setFilters({cat:"all",gender:"all",brand:"all",maxPrice:2000})} style={{ width:"100%", ...btn.out, fontSize:10, padding:"9px 0" }}>LIMPIAR FILTROS</button>
        </aside>

        {/* Grid */}
        <div style={{ flex:1, padding:"32px 40px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
            <div>
              <h1 style={{ fontSize:30, fontWeight:900, letterSpacing:-1, margin:0 }}>CATÁLOGO</h1>
              <div style={{ fontSize:12, color:T.muted, marginTop:4 }}>{filtered.length} productos</div>
            </div>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <div style={{ position:"relative" }}>
                <Search size={13} style={{ position:"absolute", left:11, top:"50%", transform:"translateY(-50%)", color:T.muted }}/>
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Buscar..." style={{ background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"8px 10px 8px 32px", fontSize:12, outline:"none", width:200 }}/>
              </div>
              <select style={{ background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"8px 12px", fontSize:12, outline:"none", cursor:"pointer" }}>
                <option>Más recientes</option>
                <option>Precio: menor a mayor</option>
                <option>Precio: mayor a menor</option>
                <option>Más vendidos</option>
              </select>
            </div>
          </div>

          {filtered.length===0 ? (
            <div style={{ textAlign:"center", padding:"80px 0", color:T.muted }}>
              <div style={{ fontSize:52, marginBottom:16 }}>🔍</div>
              <div style={{ fontSize:17, fontWeight:700, marginBottom:8 }}>Sin resultados</div>
              <div style={{ fontSize:13 }}>Prueba con otros filtros</div>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
              {filtered.map(p => <ProductCard key={p.id} product={p}/>)}
            </div>
          )}
        </div>
      </div>
    );
  }

  function FilterGroup({ label, children }) {
    return (
      <div style={{ marginBottom:28 }}>
        <div style={{ fontSize:9, fontWeight:800, letterSpacing:"0.18em", color:T.muted, marginBottom:12 }}>{label}</div>
        {children}
      </div>
    );
  }
  function FilterRow({ label, active, onClick, accent, border, text }) {
    return (
      <div onClick={onClick} style={{ display:"flex", alignItems:"center", gap:9, padding:"7px 0", cursor:"pointer", fontSize:13, color:active?accent:text, fontWeight:active?700:400 }}>
        <div style={{ width:15, height:15, border:`2px solid ${active?accent:border}`, background:active?accent:"none", flexShrink:0, transition:"all 0.18s" }}/>
        {label}
      </div>
    );
  }

  // ══════════════════════════════════════════════════
  // DETAIL PAGE
  // ══════════════════════════════════════════════════
  function DetailPage() {
    if (!selectedProduct) return null;
    const p = selectedProduct;
    const disc = p.orig>p.price ? Math.round((1-p.price/p.orig)*100) : 0;
    const inWish = wishlist.find(w => w.id===p.id);

    return (
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 80px" }}>
        <button onClick={() => setPage("catalog")} style={{ ...btn.out, fontSize:10, display:"flex", alignItems:"center", gap:8, marginBottom:36, padding:"9px 20px" }}>
          ← VOLVER AL CATÁLOGO
        </button>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64 }}>
          {/* Visual */}
          <div style={{ background:p.cardBg, display:"flex", alignItems:"center", justifyContent:"center", minHeight:400, padding:64 }}>
            <ShoeSVG accent={p.accent} size="lg"/>
          </div>

          {/* Info */}
          <div>
            <div style={{ fontSize:10, color:p.accent, fontWeight:800, letterSpacing:"0.22em", marginBottom:6 }}>{p.brand.toUpperCase()}</div>
            <h1 style={{ fontSize:44, fontWeight:900, letterSpacing:-1.5, margin:"0 0 10px" }}>{p.name}</h1>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24 }}>
              <Stars rating={p.rating} size={16}/>
              <span style={{ fontSize:13, color:T.muted }}>{p.rating} · {p.reviews} reseñas</span>
            </div>

            <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:24 }}>
              <span style={{ fontSize:38, fontWeight:900, color:p.accent }}>Bs. {p.price.toLocaleString()}</span>
              {disc>0 && <>
                <span style={{ fontSize:20, color:T.muted, textDecoration:"line-through" }}>Bs. {p.orig}</span>
                <span style={{ background:T.acc, color:"#fff", fontSize:11, fontWeight:800, padding:"3px 10px", letterSpacing:"0.05em" }}>-{disc}%</span>
              </>}
            </div>

            <p style={{ fontSize:14, color:T.muted, lineHeight:1.8, marginBottom:32, maxWidth:460 }}>{p.desc}</p>

            {/* Sizes */}
            <div style={{ marginBottom:28 }}>
              <div style={{ fontSize:10, fontWeight:800, letterSpacing:"0.18em", marginBottom:12, color:T.muted }}>
                TALLA: <span style={{ color:T.acc }}>{selectedSize || "SELECCIONAR"}</span>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {p.sizes.map(sz => (
                  <button key={sz} onClick={() => setSelectedSize(sz)}
                    style={{ width:46, height:46, border:`2px solid ${selectedSize===sz?p.accent:T.border}`, background:selectedSize===sz?p.accent:"none", color:selectedSize===sz?"#fff":T.text, fontSize:13, fontWeight:700, cursor:"pointer", transition:"all 0.18s" }}>
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div style={{ marginBottom:28 }}>
              <div style={{ fontSize:10, fontWeight:800, letterSpacing:"0.18em", marginBottom:10, color:T.muted }}>COLORES</div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {p.colors.map(c => <span key={c} style={{ border:`1px solid ${T.border}`, padding:"4px 12px", fontSize:12, color:T.muted }}>{c}</span>)}
              </div>
            </div>

            {/* Stock */}
            <div style={{ marginBottom:28, fontSize:13, fontWeight:700, color:p.stock===0?"#ff4444":p.stock<=5?"#FF8C00":"#44cc44" }}>
              {p.stock===0 ? "❌ AGOTADO" : p.stock<=5 ? `⚠️ ÚLTIMAS ${p.stock} UNIDADES` : `✓ EN STOCK — ${p.stock} disponibles`}
            </div>

            {/* Actions */}
            <div style={{ display:"flex", gap:12, marginBottom:12 }}>
              <button onClick={() => addToCart(p, selectedSize)} disabled={p.stock===0}
                style={{ flex:1, ...btn.acc, padding:"17px 0", fontSize:13, opacity:p.stock===0?0.45:1 }}>
                {p.stock===0 ? "AGOTADO" : "AGREGAR AL CARRITO"}
              </button>
              <button onClick={() => toggleWish(p)}
                style={{ ...btn.out, padding:"17px 18px", display:"flex", alignItems:"center" }}>
                <Heart size={20} fill={inWish?T.acc:"none"} color={inWish?T.acc:T.text}/>
              </button>
            </div>
            <button onClick={() => { setCheckoutOpen(true); if(p.stock>0 && selectedSize) addToCart(p, selectedSize||p.sizes[0]); }}
              style={{ ...btn.wa, fontSize:13 }}>
              📱 PEDIR POR WHATSAPP
            </button>
          </div>
        </div>

        {/* Related */}
        <div style={{ marginTop:80 }}>
          <h3 style={{ fontSize:26, fontWeight:900, letterSpacing:-0.5, marginBottom:28 }}>TAMBIÉN TE PUEDE GUSTAR</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
            {ALL_PRODUCTS.filter(pr => pr.cat===p.cat && pr.id!==p.id).slice(0,4).map(pr => <ProductCard key={pr.id} product={pr}/>)}
          </div>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════
  // WISHLIST PAGE
  // ══════════════════════════════════════════════════
  function WishlistPage() {
    return (
      <div style={{ padding:"48px 80px", minHeight:"60vh" }}>
        <div style={{ fontSize:10, color:T.acc, fontWeight:800, letterSpacing:"0.22em", marginBottom:8 }}>GUARDADOS</div>
        <h1 style={{ fontSize:42, fontWeight:900, letterSpacing:-1.5, marginBottom:36 }}>MI WISHLIST</h1>
        {wishlist.length===0 ? (
          <div style={{ textAlign:"center", padding:"80px 0", color:T.muted }}>
            <Heart size={56} style={{ opacity:0.2, marginBottom:20 }}/>
            <div style={{ fontSize:18, fontWeight:700, marginBottom:8 }}>Tu wishlist está vacía</div>
            <div style={{ fontSize:14, marginBottom:28 }}>Guarda los productos que te gustan para comprarlos luego</div>
            <button onClick={() => setPage("catalog")} style={btn.acc}>EXPLORAR CATÁLOGO</button>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
            {wishlist.map(p => <ProductCard key={p.id} product={p}/>)}
          </div>
        )}
      </div>
    );
  }

  // ══════════════════════════════════════════════════
  // ADMIN PAGE
  // ══════════════════════════════════════════════════
  function AdminPage() {
    if (!adminAuthed) {
      return (
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"calc(100vh - 64px)", padding:24 }}>
          <div style={{ background:T.card, border:`1px solid ${T.border}`, padding:48, width:"100%", maxWidth:380 }}>
            <div style={{ fontSize:10, color:T.acc, fontWeight:800, letterSpacing:"0.22em", marginBottom:8 }}>ÁREA RESTRINGIDA</div>
            <h2 style={{ fontSize:30, fontWeight:900, letterSpacing:-1, marginBottom:8 }}>PANEL ADMIN</h2>
            <p style={{ color:T.muted, fontSize:13, marginBottom:28, lineHeight:1.7 }}>Ingresa tu contraseña de administrador para acceder al panel de control.</p>
            <input type="password" value={adminPass} onChange={e=>setAdminPass(e.target.value)}
              onKeyDown={e=>e.key==="Enter" && (adminPass===ADMIN_PASS ? setAdminAuthed(true) : notify("❌ Contraseña incorrecta"))}
              placeholder="Contraseña" style={{ width:"100%", background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"12px 14px", fontSize:14, outline:"none", marginBottom:14, boxSizing:"border-box" }}/>
            <button onClick={() => adminPass===ADMIN_PASS ? setAdminAuthed(true) : notify("❌ Contraseña incorrecta")}
              style={{ width:"100%", ...btn.acc, padding:14 }}>INGRESAR</button>
            <div style={{ fontSize:11, color:T.muted, marginTop:14, textAlign:"center" }}>Demo: contraseña es <strong>zapatos2024</strong></div>
          </div>
        </div>
      );
    }

    const lowStock = ALL_PRODUCTS.filter(p=>p.stock<=5);
    const MONTH_DATA = [["Ene",6800],["Feb",8200],["Mar",7400],["Abr",9100],["May",11200],["Jun",5650]];

    return (
      <div style={{ display:"flex", minHeight:"calc(100vh - 64px)" }}>
        {/* Admin Sidebar */}
        <aside style={{ width:210, background: dark?"#0c0c0c":"#f7f7f7", borderRight:`1px solid ${T.border}`, padding:"28px 16px", display:"flex", flexDirection:"column" }}>
          <div style={{ fontSize:9, fontWeight:800, letterSpacing:"0.2em", color:T.acc, marginBottom:24 }}>ADMIN PANEL</div>
          {[
            ["dashboard", BarChart2, "Dashboard"],
            ["products",  Package,   "Productos"],
            ["orders",    TrendingUp,"Pedidos"],
            ["clients",   Users,     "Clientes"],
          ].map(([id, Icon, label]) => (
            <button key={id} onClick={() => setAdminTab(id)} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px", marginBottom:4, cursor:"pointer", background:adminTab===id?T.acc:"none", color:adminTab===id?"#fff":T.muted, fontSize:12, fontWeight:adminTab===id?800:400, border:"none", textAlign:"left", transition:"all 0.18s" }}>
              <Icon size={15}/> {label}
            </button>
          ))}
          <div style={{ marginTop:"auto" }}>
            <button onClick={() => { setAdminAuthed(false); setAdminPass(""); }} style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 12px", cursor:"pointer", background:"none", color:T.muted, fontSize:12, border:"none", width:"100%" }}>
              <LogOut size={14}/> Cerrar sesión
            </button>
          </div>
        </aside>

        {/* Admin Content */}
        <div style={{ flex:1, padding:32, overflow:"auto" }}>

          {adminTab==="dashboard" && (
            <div>
              <h1 style={{ fontSize:26, fontWeight:900, letterSpacing:-0.5, margin:"0 0 28px" }}>DASHBOARD</h1>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
                {[
                  { label:"Ventas Totales", value:"Bs. 48.350", change:"+12% mes", color:"#44cc44" },
                  { label:"Pedidos",        value:"67",         change:"+8 esta semana", color:T.acc },
                  { label:"Productos",      value:"12",         change:"activos", color:"#00C4FF" },
                  { label:"Stock Crítico",  value:lowStock.length, change:"items bajos", color:"#FF8C00" },
                ].map(c => (
                  <div key={c.label} style={{ background:T.card, border:`1px solid ${T.border}`, padding:20 }}>
                    <div style={{ fontSize:26, fontWeight:900, marginBottom:4 }}>{c.value}</div>
                    <div style={{ fontSize:11, color:T.muted, marginBottom:6 }}>{c.label}</div>
                    <div style={{ fontSize:10, fontWeight:700, color:c.color }}>{c.change}</div>
                  </div>
                ))}
              </div>

              {lowStock.length>0 && (
                <div style={{ background:"rgba(255,69,0,0.08)", border:"1px solid rgba(255,69,0,0.25)", padding:20, marginBottom:28 }}>
                  <div style={{ fontWeight:800, marginBottom:12, color:T.acc, fontSize:13 }}>⚠️ STOCK CRÍTICO</div>
                  {lowStock.map(p => (
                    <div key={p.id} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:`1px solid ${T.border}`, fontSize:13 }}>
                      <span style={{ fontWeight:600 }}>{p.brand} {p.name}</span>
                      <span style={{ color:p.stock===0?"#ff4444":"#FF8C00", fontWeight:800 }}>{p.stock===0?"AGOTADO":`${p.stock} unidades`}</span>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
                <div style={{ background:T.card, border:`1px solid ${T.border}`, padding:20 }}>
                  <div style={{ fontWeight:800, marginBottom:16, fontSize:13 }}>VENTAS MENSUALES (Bs.)</div>
                  {MONTH_DATA.map(([m,v]) => (
                    <div key={m} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
                      <div style={{ width:28, fontSize:10, color:T.muted, fontWeight:600 }}>{m}</div>
                      <div style={{ flex:1, background: dark?"#1a1a1a":"#eee", height:22, position:"relative" }}>
                        <div style={{ width:`${Math.round(v/12000*100)}%`, height:"100%", background:`linear-gradient(90deg,${T.acc},#FF0070)` }}/>
                      </div>
                      <div style={{ width:52, fontSize:11, fontWeight:700, textAlign:"right" }}>{v.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background:T.card, border:`1px solid ${T.border}`, padding:20 }}>
                  <div style={{ fontWeight:800, marginBottom:16, fontSize:13 }}>MÁS VENDIDOS</div>
                  {[
                    { name:"Air Force 1",   brand:"Nike",    sold:45, pct:90 },
                    { name:"Ultraboost 22", brand:"Adidas",  sold:38, pct:76 },
                    { name:"Jordan 1 Retro",brand:"Nike",    sold:32, pct:64 },
                    { name:"Chuck Taylor",  brand:"Converse",sold:28, pct:56 },
                    { name:"Old Skool",     brand:"Vans",    sold:21, pct:42 },
                  ].map(item => (
                    <div key={item.name} style={{ marginBottom:12 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                        <span style={{ fontWeight:600 }}>{item.name} <span style={{ color:T.muted, fontWeight:400 }}>({item.brand})</span></span>
                        <span style={{ color:T.acc, fontWeight:800 }}>{item.sold}</span>
                      </div>
                      <div style={{ background: dark?"#1a1a1a":"#eee", height:5 }}>
                        <div style={{ width:`${item.pct}%`, height:"100%", background:T.acc }}/>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {adminTab==="products" && (
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
                <h1 style={{ fontSize:26, fontWeight:900, letterSpacing:-0.5, margin:0 }}>PRODUCTOS</h1>
                <button style={{ ...btn.acc }}>+ NUEVO PRODUCTO</button>
              </div>
              <div style={{ border:`1px solid ${T.border}`, overflow:"hidden" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                  <thead>
                    <tr style={{ background: dark?"#1a1a1a":"#f0f0f0" }}>
                      {["SKU","Producto","Marca","Precio","Stock","Estado",""].map(h=>(
                        <th key={h} style={{ padding:"11px 14px", textAlign:"left", fontSize:9, fontWeight:800, letterSpacing:"0.15em", color:T.muted }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ALL_PRODUCTS.map((p,i) => (
                      <tr key={p.id} style={{ borderTop:`1px solid ${T.border}`, background: i%2===0?"transparent":dark?"rgba(255,255,255,0.01)":"rgba(0,0,0,0.01)" }}>
                        <td style={{ padding:"11px 14px", color:T.muted, fontFamily:"monospace", fontSize:11 }}>SKU-{String(p.id).padStart(3,"0")}</td>
                        <td style={{ padding:"11px 14px", fontWeight:700 }}>{p.name}</td>
                        <td style={{ padding:"11px 14px", color:T.muted }}>{p.brand}</td>
                        <td style={{ padding:"11px 14px", fontWeight:800, color:T.acc }}>Bs. {p.price}</td>
                        <td style={{ padding:"11px 14px" }}><span style={{ color:p.stock===0?"#ff4444":p.stock<=5?"#FF8C00":"#44cc44", fontWeight:700 }}>{p.stock}</span></td>
                        <td style={{ padding:"11px 14px" }}>
                          <span style={{ background:p.stock===0?"rgba(255,68,68,0.15)":"rgba(68,204,68,0.15)", color:p.stock===0?"#ff4444":"#44cc44", padding:"2px 8px", fontSize:9, fontWeight:800, letterSpacing:"0.1em" }}>
                            {p.stock===0?"AGOTADO":"DISPONIBLE"}
                          </span>
                        </td>
                        <td style={{ padding:"11px 14px" }}>
                          <div style={{ display:"flex", gap:6 }}>
                            <button style={{ background:"none", border:`1px solid ${T.border}`, color:T.text, padding:"4px 8px", cursor:"pointer", fontSize:10 }}><Edit size={11}/></button>
                            <button style={{ background:"none", border:"1px solid rgba(255,68,68,0.3)", color:"#ff4444", padding:"4px 8px", cursor:"pointer", fontSize:10 }}><Trash2 size={11}/></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {adminTab==="orders" && (
            <div>
              <h1 style={{ fontSize:26, fontWeight:900, letterSpacing:-0.5, margin:"0 0 28px" }}>PEDIDOS</h1>
              <div style={{ border:`1px solid ${T.border}`, overflow:"hidden" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                  <thead>
                    <tr style={{ background: dark?"#1a1a1a":"#f0f0f0" }}>
                      {["# Pedido","Cliente","Productos","Total","Estado","Fecha"].map(h=>(
                        <th key={h} style={{ padding:"11px 14px", textAlign:"left", fontSize:9, fontWeight:800, letterSpacing:"0.15em", color:T.muted }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id:"001", client:"Carlos M.", items:"Nike AM270 x1", total:850, status:"Entregado", date:"24/01/2025" },
                      { id:"002", client:"María L.", items:"Adidas UB22 x2", total:1840, status:"En camino", date:"24/01/2025" },
                      { id:"003", client:"Roberto K.", items:"Jordan 1 x1, Vans x1", total:1580, status:"Pendiente", date:"25/01/2025" },
                      { id:"004", client:"Ana P.", items:"Converse CT x2", total:700, status:"Confirmado", date:"25/01/2025" },
                      { id:"005", client:"Luis G.", items:"Air Force 1 x1", total:780, status:"Entregado", date:"25/01/2025" },
                    ].map(o => (
                      <tr key={o.id} style={{ borderTop:`1px solid ${T.border}` }}>
                        <td style={{ padding:"11px 14px", fontFamily:"monospace", color:T.acc, fontWeight:700 }}>#{o.id}</td>
                        <td style={{ padding:"11px 14px", fontWeight:700 }}>{o.client}</td>
                        <td style={{ padding:"11px 14px", color:T.muted }}>{o.items}</td>
                        <td style={{ padding:"11px 14px", fontWeight:800 }}>Bs. {o.total.toLocaleString()}</td>
                        <td style={{ padding:"11px 14px" }}>
                          <span style={{ padding:"3px 10px", fontSize:9, fontWeight:800, letterSpacing:"0.1em",
                            background:o.status==="Entregado"?"rgba(68,204,68,0.15)":o.status==="Pendiente"?"rgba(255,184,0,0.15)":"rgba(0,196,255,0.15)",
                            color:o.status==="Entregado"?"#44cc44":o.status==="Pendiente"?"#FFB800":"#00C4FF" }}>
                            {o.status.toUpperCase()}
                          </span>
                        </td>
                        <td style={{ padding:"11px 14px", color:T.muted }}>{o.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {adminTab==="clients" && (
            <div>
              <h1 style={{ fontSize:26, fontWeight:900, letterSpacing:-0.5, margin:"0 0 28px" }}>CLIENTES</h1>
              <div style={{ border:`1px solid ${T.border}`, overflow:"hidden" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                  <thead>
                    <tr style={{ background: dark?"#1a1a1a":"#f0f0f0" }}>
                      {["Cliente","Ciudad","Pedidos","Total Gastado","Último Pedido"].map(h=>(
                        <th key={h} style={{ padding:"11px 14px", textAlign:"left", fontSize:9, fontWeight:800, letterSpacing:"0.15em", color:T.muted }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name:"Carlos Mendoza", city:"Santa Cruz", orders:5, total:4250, last:"24/01/2025" },
                      { name:"María López", city:"Cochabamba", orders:3, total:2760, last:"24/01/2025" },
                      { name:"Roberto Kim", city:"La Paz", orders:8, total:7890, last:"25/01/2025" },
                      { name:"Ana Pérez", city:"Sucre", orders:2, total:1400, last:"25/01/2025" },
                      { name:"Luis García", city:"Santa Cruz", orders:6, total:5280, last:"25/01/2025" },
                    ].map((c,i) => (
                      <tr key={c.name} style={{ borderTop:`1px solid ${T.border}`, background: i%2===0?"transparent":dark?"rgba(255,255,255,0.01)":"rgba(0,0,0,0.01)" }}>
                        <td style={{ padding:"11px 14px", fontWeight:700 }}>{c.name}</td>
                        <td style={{ padding:"11px 14px", color:T.muted }}>{c.city}</td>
                        <td style={{ padding:"11px 14px", fontWeight:600 }}>{c.orders}</td>
                        <td style={{ padding:"11px 14px", fontWeight:800, color:T.acc }}>Bs. {c.total.toLocaleString()}</td>
                        <td style={{ padding:"11px 14px", color:T.muted }}>{c.last}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════════
  return (
    <div style={{ minHeight:"100vh", background:T.bg, color:T.text, fontFamily:"'Helvetica Neue',Arial,sans-serif", transition:"background 0.3s, color 0.3s", position:"relative" }}>

      {/* TOAST NOTIFICATION */}
      {notification && (
        <div style={{ position:"fixed", top:76, right:20, zIndex:9999, background:dark?"#1c1c1c":"#fff", border:`1px solid ${T.border}`, boxShadow:"0 8px 30px rgba(0,0,0,0.35)", padding:"11px 20px", fontSize:12, fontWeight:700, maxWidth:280 }}>
          {notification}
        </div>
      )}

      {/* ─── HEADER ─────────────────────────────── */}
      <header style={{ position:"sticky", top:0, zIndex:100, background: dark?"rgba(8,8,8,0.96)":"rgba(255,255,255,0.96)", backdropFilter:"blur(12px)", borderBottom:`1px solid ${T.border}`, padding:"0 48px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>

        {/* Logo + Nav */}
        <div style={{ display:"flex", alignItems:"center", gap:48 }}>
          <div onClick={() => setPage("home")} style={{ fontSize:18, fontWeight:900, letterSpacing:-0.5, cursor:"pointer" }}>
            ZAPATILLAS<span style={{ color:T.acc }}>BOL</span>
          </div>
          <nav style={{ display:"flex", gap:28 }}>
            {[["home","INICIO"],["catalog","CATÁLOGO"],["wishlist","WISHLIST"],["admin","ADMIN"]].map(([pg,label]) => (
              <span key={pg} onClick={() => setPage(pg)} style={{ fontSize:11, fontWeight:700, letterSpacing:"0.12em", cursor:"pointer", color: page===pg ? T.text : T.muted, borderBottom:`2px solid ${page===pg?T.acc:"transparent"}`, paddingBottom:2, transition:"all 0.18s" }}>
                {label}
              </span>
            ))}
          </nav>
        </div>

        {/* Actions */}
        <div style={{ display:"flex", alignItems:"center", gap:4 }}>
          {searchOpen ? (
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ position:"relative" }}>
                <Search size={13} style={{ position:"absolute", left:10, top:"50%", transform:"translateY(-50%)", color:T.muted }}/>
                <input value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} autoFocus placeholder="Buscar..." style={{ background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"7px 10px 7px 30px", fontSize:12, outline:"none", width:180 }}/>
              </div>
              <button onClick={() => { setSearchOpen(false); if(searchQuery) setPage("catalog"); }} style={btn.icon}><Search size={18}/></button>
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)} style={btn.icon}><Search size={19}/></button>
          )}

          <button onClick={() => setDark(!dark)} style={btn.icon}>
            {dark ? <Sun size={18}/> : <Moon size={18}/>}
          </button>

          <button onClick={() => setPage("wishlist")} style={{ ...btn.icon, position:"relative" }}>
            <Heart size={20} fill={wishlist.length>0?T.acc:"none"} color={wishlist.length>0?T.acc:T.text}/>
            {wishlist.length>0 && <span style={{ position:"absolute", top:4, right:4, background:T.acc, color:"#fff", borderRadius:10, fontSize:9, fontWeight:800, width:14, height:14, display:"flex", alignItems:"center", justifyContent:"center" }}>{wishlist.length}</span>}
          </button>

          <button onClick={() => setCartOpen(!cartOpen)} style={{ ...btn.icon, position:"relative" }}>
            <ShoppingCart size={20}/>
            {cartCount>0 && <span style={{ position:"absolute", top:4, right:4, background:T.acc, color:"#fff", borderRadius:10, fontSize:9, fontWeight:800, minWidth:14, height:14, padding:"0 2px", display:"flex", alignItems:"center", justifyContent:"center" }}>{cartCount}</span>}
          </button>
        </div>
      </header>

      {/* ─── PAGES ───────────────────────────────── */}
      <main>
        {page==="home"    && <HomePage/>}
        {page==="catalog" && <CatalogPage/>}
        {page==="detail"  && <DetailPage/>}
        {page==="wishlist"&& <WishlistPage/>}
        {page==="admin"   && <AdminPage/>}
      </main>

      {/* ─── CART DRAWER ─────────────────────────── */}
      {cartOpen && (
        <div style={{ position:"fixed", inset:0, zIndex:200 }}>
          <div onClick={() => setCartOpen(false)} style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.72)" }}/>
          <div style={{ position:"absolute", right:0, top:0, bottom:0, width:400, background: dark?"#111":"#fff", display:"flex", flexDirection:"column", boxShadow:"-12px 0 40px rgba(0,0,0,0.4)" }}>

            {/* Cart Header */}
            <div style={{ padding:"20px 24px", borderBottom:`1px solid ${T.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontWeight:900, fontSize:16, letterSpacing:-0.5 }}>CARRITO <span style={{ color:T.muted, fontWeight:400 }}>({cartCount})</span></div>
              <button onClick={() => setCartOpen(false)} style={btn.icon}><X size={20}/></button>
            </div>

            {/* Cart Items */}
            <div style={{ flex:1, overflow:"auto", padding:24 }}>
              {cart.length===0 ? (
                <div style={{ textAlign:"center", padding:"48px 0", color:T.muted }}>
                  <ShoppingCart size={48} style={{ opacity:0.2, marginBottom:16 }}/>
                  <div style={{ fontWeight:700, fontSize:15, marginBottom:6 }}>Tu carrito está vacío</div>
                  <div style={{ fontSize:13 }}>Agrega productos para continuar</div>
                </div>
              ) : cart.map(item => (
                <div key={item.key} style={{ display:"flex", gap:14, marginBottom:18, paddingBottom:18, borderBottom:`1px solid ${T.border}` }}>
                  <div style={{ width:76, height:76, background:item.product.cardBg, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <ShoeSVG accent={item.product.accent} size="sm"/>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:9, color:item.product.accent, fontWeight:800, letterSpacing:"0.15em" }}>{item.product.brand}</div>
                    <div style={{ fontWeight:800, fontSize:13, marginBottom:2 }}>{item.product.name}</div>
                    <div style={{ fontSize:11, color:T.muted, marginBottom:8 }}>T.{item.size}</div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <button onClick={() => updateQty(item.key,-1)} style={{ width:24, height:24, background:"none", border:`1px solid ${T.border}`, cursor:"pointer", color:T.text, display:"flex", alignItems:"center", justifyContent:"center" }}><Minus size={11}/></button>
                        <span style={{ fontWeight:800, fontSize:13, minWidth:20, textAlign:"center" }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.key,+1)} style={{ width:24, height:24, background:"none", border:`1px solid ${T.border}`, cursor:"pointer", color:T.text, display:"flex", alignItems:"center", justifyContent:"center" }}><Plus size={11}/></button>
                      </div>
                      <span style={{ fontWeight:900, color:T.acc }}>Bs. {(item.price*item.qty).toLocaleString()}</span>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.key)} style={{ ...btn.icon, alignSelf:"flex-start", padding:2, opacity:0.5 }}><X size={15}/></button>
                </div>
              ))}
            </div>

            {/* Cart Footer */}
            {cart.length>0 && (
              <div style={{ padding:"20px 24px", borderTop:`1px solid ${T.border}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:T.muted, marginBottom:6 }}>
                  <span>Subtotal</span><span style={{ color:T.text, fontWeight:700 }}>Bs. {cartTotal.toLocaleString()}</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:T.muted, marginBottom:16, paddingBottom:16, borderBottom:`1px solid ${T.border}` }}>
                  <span>Envío</span><span style={{ color:"#44cc44", fontWeight:600 }}>A coordinar</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"baseline", marginBottom:18 }}>
                  <span style={{ fontWeight:900, fontSize:16, letterSpacing:-0.5 }}>TOTAL</span>
                  <span style={{ fontWeight:900, fontSize:24, color:T.acc }}>Bs. {cartTotal.toLocaleString()}</span>
                </div>
                <button onClick={() => { setCartOpen(false); setCheckoutOpen(true); }} style={{ width:"100%", ...btn.acc, padding:14, fontSize:12, marginBottom:10 }}>
                  FINALIZAR PEDIDO
                </button>
                <button onClick={() => { setCartOpen(false); setCheckoutOpen(true); }} style={{ ...btn.wa }}>
                  📱 PEDIR POR WHATSAPP
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── CHECKOUT MODAL ──────────────────────── */}
      {checkoutOpen && (
        <div style={{ position:"fixed", inset:0, zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div onClick={() => setCheckoutOpen(false)} style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.82)" }}/>
          <div style={{ position:"relative", background: dark?"#111":"#fff", width:"100%", maxWidth:480, padding:40, maxHeight:"90vh", overflow:"auto", boxShadow:"0 24px 60px rgba(0,0,0,0.6)" }}>
            <button onClick={() => setCheckoutOpen(false)} style={{ position:"absolute", top:16, right:16, ...btn.icon }}><X size={18}/></button>

            <div style={{ fontSize:10, color:"#25D366", fontWeight:800, letterSpacing:"0.22em", marginBottom:8 }}>PEDIDO VÍA WHATSAPP</div>
            <h2 style={{ fontSize:28, fontWeight:900, letterSpacing:-0.5, margin:"0 0 6px" }}>FINALIZAR PEDIDO</h2>
            <p style={{ color:T.muted, fontSize:13, marginBottom:28, lineHeight:1.7 }}>Completa tus datos y enviaremos tu pedido directamente a WhatsApp.</p>

            {/* Summary */}
            {cart.length>0 && (
              <div style={{ background: dark?"#1a1a1a":"#f5f5f5", padding:16, marginBottom:24 }}>
                <div style={{ fontSize:9, fontWeight:800, letterSpacing:"0.18em", marginBottom:10, color:T.muted }}>RESUMEN DEL PEDIDO</div>
                {cart.map(item => (
                  <div key={item.key} style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:5 }}>
                    <span style={{ color:T.muted }}>{item.product.brand} {item.product.name} (T.{item.size}) x{item.qty}</span>
                    <span style={{ fontWeight:700 }}>Bs. {(item.price*item.qty).toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ borderTop:`1px solid ${T.border}`, marginTop:10, paddingTop:10, display:"flex", justifyContent:"space-between", fontWeight:900, fontSize:14 }}>
                  <span>TOTAL</span>
                  <span style={{ color:T.acc }}>Bs. {cartTotal.toLocaleString()}</span>
                </div>
              </div>
            )}

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
              <div>
                <label style={{ fontSize:9, fontWeight:800, letterSpacing:"0.18em", display:"block", marginBottom:6, color:T.muted }}>NOMBRE *</label>
                <input value={order.name} onChange={e=>setOrder(d=>({...d,name:e.target.value}))} placeholder="Juan Pérez" style={{ width:"100%", background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"11px 12px", fontSize:13, outline:"none", boxSizing:"border-box" }}/>
              </div>
              <div>
                <label style={{ fontSize:9, fontWeight:800, letterSpacing:"0.18em", display:"block", marginBottom:6, color:T.muted }}>TELÉFONO *</label>
                <input value={order.phone} onChange={e=>setOrder(d=>({...d,phone:e.target.value}))} placeholder="7XXXXXXX" style={{ width:"100%", background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"11px 12px", fontSize:13, outline:"none", boxSizing:"border-box" }}/>
              </div>
            </div>
            <div style={{ marginBottom:12 }}>
              <label style={{ fontSize:9, fontWeight:800, letterSpacing:"0.18em", display:"block", marginBottom:6, color:T.muted }}>DIRECCIÓN *</label>
              <input value={order.address} onChange={e=>setOrder(d=>({...d,address:e.target.value}))} placeholder="Av. Principal #123, Barrio..." style={{ width:"100%", background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"11px 12px", fontSize:13, outline:"none", boxSizing:"border-box" }}/>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:28 }}>
              <div>
                <label style={{ fontSize:9, fontWeight:800, letterSpacing:"0.18em", display:"block", marginBottom:6, color:T.muted }}>CIUDAD *</label>
                <select value={order.city} onChange={e=>setOrder(d=>({...d,city:e.target.value}))} style={{ width:"100%", background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"11px 12px", fontSize:13, outline:"none", cursor:"pointer" }}>
                  <option value="">Seleccionar...</option>
                  {["Santa Cruz","La Paz","Cochabamba","Sucre","Oruro","Potosí","Trinidad","Cobija","Tarija"].map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize:9, fontWeight:800, letterSpacing:"0.18em", display:"block", marginBottom:6, color:T.muted }}>REFERENCIA</label>
                <input value={order.ref} onChange={e=>setOrder(d=>({...d,ref:e.target.value}))} placeholder="Cerca de..." style={{ width:"100%", background:T.surf, border:`1px solid ${T.border}`, color:T.text, padding:"11px 12px", fontSize:13, outline:"none", boxSizing:"border-box" }}/>
              </div>
            </div>

            <button onClick={sendWhatsApp} style={{ ...btn.wa, padding:"18px", fontSize:14, letterSpacing:"0.1em" }}>
              📱 ENVIAR PEDIDO POR WHATSAPP
            </button>
            <p style={{ textAlign:"center", fontSize:10, color:T.muted, marginTop:12 }}>Al confirmar se abrirá WhatsApp con tu pedido listo para enviar</p>
          </div>
        </div>
      )}

      {/* ─── FLOATING WA BUTTON ──────────────────── */}
      <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noreferrer"
        style={{ position:"fixed", bottom:24, right:24, zIndex:150, width:54, height:54, background:"#25D366", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, boxShadow:"0 4px 20px rgba(37,211,102,0.45)", textDecoration:"none", cursor:"pointer", transition:"transform 0.2s" }}
        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.08)"}
        onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
        📱
      </a>
    </div>
  );
}
