// Admin.jsx — v4.0 FULL FEATURED
// ✅ Rasm: desktop file picker (multiple)
// ✅ Valyuta: EUR/USD/RUB/UZS
// ✅ Kategoriya: qo'shish/o'chirish, Sd7 ga sync
// ✅ Home3 email → admin panel sinxron
// ✅ To'liq animatsiyali, ideal UI
import React, { useState, useEffect, useCallback, useRef } from 'react';
import './Adminpanel.css';

// ─── CONSTANTS ────────────────────────────────────────────────
const ADMIN_PASS = 'admin123';
const CURRENCIES = {
  EUR: { symbol:'€',    rate:1,       label:'Euro (EUR)' },
  USD: { symbol:'$',    rate:1.08,    label:'Dollar (USD)' },
  RUB: { symbol:'₽',    rate:105,     label:'Rubl (RUB)' },
  UZS: { symbol:"so'm", rate:13500,   label:"So'm (UZS)" },
};
const BADGES = ['','TOP SOTUV','YANGI','HOT','ECO','PREMIUM','EXCLUSIVE','BESTSELLER','LIMITED'];
const FUELS  = ['Benzin','Elektr','Gibrid','Dizel'];
const COLOR_OPTIONS = [
  {name:'qora',       hex:'#111111'},{name:'oq',         hex:'#f0f0f0'},
  {name:'kulrang',    hex:'#888888'},{name:'qizil',      hex:'#dc143c'},
  {name:"ko'k",      hex:'#1565c0'},{name:"och ko'k",  hex:'#42a5f5'},
  {name:'yashil',    hex:'#2e7d32'},{name:'och yashil', hex:'#4caf50'},
  {name:"to'q yashil",hex:'#1b5e20'},{name:'binafsha',  hex:'#7b1fa2'},
  {name:'apelsin',   hex:'#e65100'},{name:'sariq',      hex:'#f9a825'},
  {name:'jigarrang', hex:'#4e342e'},{name:'och kulrang', hex:'#bdbdbd'},
];
const ORDER_STATUSES = [
  {value:'pending',   label:'⏳ Kutilmoqda',    color:'#ffa400'},
  {value:'confirmed', label:'✅ Tasdiqlangan',  color:'#00aaff'},
  {value:'processing',label:'🔧 Tayyorlanmoqda',color:'#aa44ff'},
  {value:'shipped',   label:'🚚 Yetkazilmoqda', color:'#44ccff'},
  {value:'delivered', label:'📦 Yetkazildi',    color:'#44ff88'},
  {value:'cancelled', label:'❌ Bekor qilindi', color:'#ff4444'},
];
const DEFAULT_CATEGORIES = [
  {id:'sport',  label:'Sport',   icon:'⚡', color:'#ff2d2d', custom:false},
  {id:'elektr', label:'Elektr',  icon:'🔋', color:'#00ccff', custom:false},
  {id:'shahar', label:'Shahar',  icon:'🏙', color:'#ff8800', custom:false},
  {id:'offroad',label:'Off-Road',icon:'🏔', color:'#44ff88', custom:false},
  {id:'premium',label:'Premium', icon:'♛', color:'#ffcc00', custom:false},
  {id:'mini',   label:'Mini',    icon:'🛵', color:'#cc44ff', custom:false},
];

// ─── HELPERS ─────────────────────────────────────────────────
const fmt = (eur, cur) => {
  const c = CURRENCIES[cur];
  return `${c.symbol}${Math.round(eur * c.rate).toLocaleString()}`;
};
const getSt = s => ORDER_STATUSES.find(x=>x.value===s)||ORDER_STATUSES[0];
const hexOf  = n => COLOR_OPTIONS.find(x=>x.name===n)?.hex||'#666';
const b64    = file => new Promise(res=>{
  const r=new FileReader();
  r.onloadend=()=>res(r.result);
  r.readAsDataURL(file);
});

// ─── BLANK FORM ───────────────────────────────────────────────
const blankForm = () => ({
  name:'',category:'sport',priceEur:'',description:'',
  badge:'',rating:4.5,stock:10,
  colors:[],colorImages:{},
  specs:{engine:'250cc',speed:'120 km/h',weight:'145 kg',fuel:'Benzin'}
});

function getDefaultProducts(){
  return [
    {id:1,name:"SkilMaxx Viper X1",category:"sport",price:4299,colors:["kulrang","oq","to'q yashil"],colorImages:{"kulrang":"a1.1.jpg","oq":"a1.2.jpg","to'q yashil":"a1.3.jpg"},stock:12,badge:"TOP SOTUV",rating:4.8,specs:{engine:"250cc",speed:"120 km/h",weight:"145 kg",fuel:"Benzin"},description:"Sport segmentning eng tez va eng chiroyli skuteri.",soldCount:0},
    {id:2,name:"SkilMaxx Nova E2",category:"elektr",price:3899,colors:["och yashil","qora","kulrang"],colorImages:{"och yashil":"a2.1.jpg","qora":"a2.2.jpg","kulrang":"a2.3.jpg"},stock:8,badge:"ECO",rating:4.6,specs:{engine:"3000W",speed:"95 km/h",weight:"120 kg",fuel:"Elektr"},description:"Ekologik toza elektr skuteri.",soldCount:0},
    {id:3,name:"SkilMaxx Titan R3",category:"offroad",price:5499,colors:["kulrang"],colorImages:{"kulrang":"a3.1.jpg"},stock:5,badge:"YANGI",rating:4.9,specs:{engine:"400cc",speed:"130 km/h",weight:"175 kg",fuel:"Benzin"},description:"Off-road monster.",soldCount:0},
    {id:4,name:"SkilMaxx Shadow X4",category:"premium",price:6799,colors:["qora","kulrang","oq"],colorImages:{"qora":"a4.1.jpg","kulrang":"a4.2.jpg","oq":"a4.3.jpg"},stock:3,badge:"PREMIUM",rating:5.0,specs:{engine:"500cc",speed:"160 km/h",weight:"190 kg",fuel:"Benzin"},description:"Premium sinf.",soldCount:0},
    {id:5,name:"SkilMaxx Stealth S5",category:"sport",price:4599,colors:["qora","kulrang"],colorImages:{"qora":"a5.1.jpg","kulrang":"a5.2.jpg"},stock:7,badge:null,rating:4.7,specs:{engine:"300cc",speed:"140 km/h",weight:"155 kg",fuel:"Benzin"},description:"Tungi shahar uchun.",soldCount:0},
    {id:6,name:"SkilMaxx Dark Rider D6",category:"sport",price:4999,colors:["qora","kulrang"],colorImages:{"qora":"a6.1.jpg","kulrang":"a6.2.jpg"},stock:6,badge:"HOT",rating:4.8,specs:{engine:"350cc",speed:"150 km/h",weight:"162 kg",fuel:"Benzin"},description:"Qorong'u yo'llarda yorqin.",soldCount:0},
    {id:7,name:"SkilMaxx Ghost G7",category:"premium",price:7299,colors:["qora","kulrang","oq"],colorImages:{"qora":"a7.1.jpg","kulrang":"a7.2.jpg","oq":"a7.3.jpg"},stock:2,badge:"EXCLUSIVE",rating:5.0,specs:{engine:"600cc",speed:"180 km/h",weight:"200 kg",fuel:"Benzin"},description:"Shaharning ruhi.",soldCount:0},
    {id:8,name:"SkilMaxx Blaze B8",category:"shahar",price:3299,colors:["qora","oq","kulrang"],colorImages:{"qora":"a8.1.jpg","oq":"a8.2.jpg","kulrang":"a8.3.jpg"},stock:15,badge:null,rating:4.4,specs:{engine:"150cc",speed:"90 km/h",weight:"110 kg",fuel:"Benzin"},description:"Kundalik shahar sayohatlari.",soldCount:0},
    {id:9,name:"SkilMaxx Azure A9",category:"elektr",price:5199,colors:["ko'k","qora","kulrang"],colorImages:{"ko'k":"a9.1.jpg","qora":"a9.2.jpg","kulrang":"a9.3.jpg"},stock:9,badge:"ECO",rating:4.7,specs:{engine:"5000W",speed:"110 km/h",weight:"130 kg",fuel:"Elektr"},description:"Ko'k rangning ramzi.",soldCount:0},
    {id:10,name:"SkilMaxx Cobalt C10",category:"elektr",price:4799,colors:["ko'k","kulrang"],colorImages:{"ko'k":"a10.1.jpg","kulrang":"a10.2.jpg"},stock:11,badge:null,rating:4.6,specs:{engine:"4500W",speed:"105 km/h",weight:"125 kg",fuel:"Elektr"},description:"Smart screen.",soldCount:0},
    {id:11,name:"SkilMaxx Solo S11",category:"mini",price:1899,colors:["kulrang"],colorImages:{"kulrang":"a11.1.jpg"},stock:20,badge:null,rating:4.2,specs:{engine:"50cc",speed:"60 km/h",weight:"75 kg",fuel:"Benzin"},description:"Yengil mini skuter.",soldCount:0},
    {id:12,name:"SkilMaxx Leaf L12",category:"elektr",price:2799,colors:["och yashil"],colorImages:{"och yashil":"a12.1.jpg"},stock:14,badge:"ECO",rating:4.3,specs:{engine:"2000W",speed:"75 km/h",weight:"95 kg",fuel:"Elektr"},description:"Tabiat do'sti.",soldCount:0},
    {id:13,name:"SkilMaxx Violet V13",category:"premium",price:6299,colors:["oq","binafsha","ko'k"],colorImages:{"oq":"a13.1.jpg","binafsha":"a13.2.jpg","ko'k":"a13.3.jpg"},stock:4,badge:"EXCLUSIVE",rating:4.9,specs:{engine:"450cc",speed:"155 km/h",weight:"180 kg",fuel:"Benzin"},description:"Binafsha tunda porlaydi.",soldCount:0},
    {id:14,name:"SkilMaxx Terra T14",category:"offroad",price:5899,colors:["kulrang","yashil","qora"],colorImages:{"kulrang":"a14.1.jpg","yashil":"a14.2.jpg","qora":"a14.3.jpg"},stock:6,badge:null,rating:4.8,specs:{engine:"450cc",speed:"125 km/h",weight:"185 kg",fuel:"Benzin"},description:"Yer unsuri.",soldCount:0},
    {id:15,name:"SkilMaxx Phantom P15",category:"sport",price:5299,colors:["qora"],colorImages:{"qora":"a15.1.jpg"},stock:5,badge:"BESTSELLER",rating:4.9,specs:{engine:"380cc",speed:"155 km/h",weight:"165 kg",fuel:"Benzin"},description:"Fantom kabi sokin.",soldCount:0},
    {id:16,name:"SkilMaxx Dusk D16",category:"shahar",price:3499,colors:["kulrang","oq","qora"],colorImages:{"kulrang":"a16.1.jpg","oq":"a16.2.jpg","qora":"a16.3.jpg"},stock:10,badge:null,rating:4.5,specs:{engine:"175cc",speed:"100 km/h",weight:"118 kg",fuel:"Benzin"},description:"Shom paytida shahar.",soldCount:0},
    {id:17,name:"SkilMaxx Raven R17",category:"sport",price:4899,colors:["qora","kulrang"],colorImages:{"qora":"a17.1.jpg","kulrang":"a17.2.jpg"},stock:8,badge:null,rating:4.7,specs:{engine:"320cc",speed:"145 km/h",weight:"158 kg",fuel:"Benzin"},description:"Qarg'a kabi aqlli.",soldCount:0},
    {id:18,name:"SkilMaxx Onyx O18",category:"premium",price:6599,colors:["kulrang","qora"],colorImages:{"kulrang":"a18.1.jpg","qora":"a18.2.jpg"},stock:3,badge:"PREMIUM",rating:4.9,specs:{engine:"520cc",speed:"165 km/h",weight:"195 kg",fuel:"Benzin"},description:"Oniks toshi kabi.",soldCount:0},
    {id:19,name:"SkilMaxx Eclipse E19",category:"sport",price:5099,colors:["qora","oq"],colorImages:{"qora":"a19.1.jpg","oq":"a19.4.jpg"},stock:7,badge:"HOT",rating:4.8,specs:{engine:"360cc",speed:"152 km/h",weight:"168 kg",fuel:"Benzin"},description:"Quyosh tutilishi.",soldCount:0},
    {id:20,name:"SkilMaxx Obsidian X20",category:"premium",price:7499,colors:["qora","oq"],colorImages:{"qora":"a20.1.jpg","oq":"a20.5.jpg"},stock:2,badge:"EXCLUSIVE",rating:5.0,specs:{engine:"650cc",speed:"190 km/h",weight:"210 kg",fuel:"Benzin"},description:"Obsidian.",soldCount:0},
    {id:21,name:"SkilMaxx Noir N21",category:"sport",price:4399,colors:["qora"],colorImages:{"qora":"a21.1.jpg"},stock:9,badge:null,rating:4.6,specs:{engine:"270cc",speed:"135 km/h",weight:"150 kg",fuel:"Benzin"},description:"Frantsuz elegantligi.",soldCount:0},
    {id:22,name:"SkilMaxx Vanta V22",category:"sport",price:4699,colors:["qora"],colorImages:{"qora":"a22.1.jpg"},stock:8,badge:null,rating:4.7,specs:{engine:"290cc",speed:"138 km/h",weight:"153 kg",fuel:"Benzin"},description:"Eng sirli skuter.",soldCount:0},
    {id:23,name:"SkilMaxx Pearl P23",category:"premium",price:6999,colors:["oq"],colorImages:{"oq":"a23.1.jpg"},stock:4,badge:"PREMIUM",rating:4.9,specs:{engine:"480cc",speed:"158 km/h",weight:"185 kg",fuel:"Benzin"},description:"Marvarid oq.",soldCount:0},
    {id:24,name:"SkilMaxx Midnight M24",category:"sport",price:4799,colors:["qora"],colorImages:{"qora":"a24.1.jpg"},stock:6,badge:null,rating:4.7,specs:{engine:"310cc",speed:"142 km/h",weight:"157 kg",fuel:"Benzin"},description:"Yarim tunning siri.",soldCount:0},
    {id:25,name:"SkilMaxx Ace A25",category:"sport",price:3999,colors:["qora"],colorImages:{"qora":"a25.1.jpg"},stock:13,badge:"TOP SOTUV",rating:4.5,specs:{engine:"230cc",speed:"118 km/h",weight:"140 kg",fuel:"Benzin"},description:"Arzon narxda premium.",soldCount:0},
    {id:26,name:"SkilMaxx Strike S26",category:"sport",price:4199,colors:["qora"],colorImages:{"qora":"a26.1.jpg"},stock:10,badge:null,rating:4.6,specs:{engine:"255cc",speed:"125 km/h",weight:"148 kg",fuel:"Benzin"},description:"Mushtdek zarba.",soldCount:0},
    {id:27,name:"SkilMaxx Snow S27",category:"shahar",price:3799,colors:["oq"],colorImages:{"oq":"a27.1.jpg"},stock:11,badge:null,rating:4.5,specs:{engine:"200cc",speed:"105 km/h",weight:"125 kg",fuel:"Benzin"},description:"Qor kabi toza.",soldCount:0},
    {id:28,name:"SkilMaxx Forest F28",category:"offroad",price:5699,colors:["yashil","qora"],colorImages:{"yashil":"a28.1.jpg","qora":"a28.2.jpg"},stock:5,badge:"YANGI",rating:4.8,specs:{engine:"420cc",speed:"118 km/h",weight:"180 kg",fuel:"Benzin"},description:"O'rmon fotihi.",soldCount:0},
    {id:29,name:"SkilMaxx Jungle J29",category:"offroad",price:5999,colors:["to'q yashil","qora","kulrang"],colorImages:{"to'q yashil":"a29.1.jpg","qora":"a29.2.jpg","kulrang":"a29.3.jpg"},stock:4,badge:"HOT",rating:4.9,specs:{engine:"460cc",speed:"122 km/h",weight:"183 kg",fuel:"Benzin"},description:"Jungle master.",soldCount:0},
    {id:30,name:"SkilMaxx Cosmos C30",category:"premium",price:6899,colors:["kulrang","qora","binafsha"],colorImages:{"kulrang":"a30.1.jpg","qora":"a30.2.jpg","binafsha":"a30.3.jpg"},stock:3,badge:"EXCLUSIVE",rating:4.9,specs:{engine:"540cc",speed:"170 km/h",weight:"198 kg",fuel:"Benzin"},description:"Koinot ilhomi.",soldCount:0},
    {id:31,name:"SkilMaxx Galaxy G31",category:"premium",price:7199,colors:["qora","kulrang","binafsha"],colorImages:{"qora":"a31.1.jpg","kulrang":"a31.2.jpg","binafsha":"a31.3.jpg"},stock:2,badge:"PREMIUM",rating:5.0,specs:{engine:"580cc",speed:"175 km/h",weight:"202 kg",fuel:"Benzin"},description:"Galaktika sayohati.",soldCount:0},
    {id:32,name:"SkilMaxx Storm S32",category:"sport",price:4599,colors:["qora","kulrang","oq"],colorImages:{"qora":"a32.1.jpg","kulrang":"a32.2.jpg","oq":"a32.3.jpg"},stock:8,badge:null,rating:4.7,specs:{engine:"335cc",speed:"148 km/h",weight:"160 kg",fuel:"Benzin"},description:"Bo'ron kabi kuchli.",soldCount:0},
    {id:33,name:"SkilMaxx Orca O33",category:"shahar",price:3599,colors:["qora","oq","kulrang"],colorImages:{"qora":"a33.1.jpg","oq":"a33.2.jpg","kulrang":"a33.3.jpg"},stock:12,badge:null,rating:4.5,specs:{engine:"185cc",speed:"98 km/h",weight:"115 kg",fuel:"Benzin"},description:"Orka kabi chaqqon.",soldCount:0},
    {id:34,name:"SkilMaxx Blaze Orange B34",category:"sport",price:4299,colors:["apelsin","qora"],colorImages:{"apelsin":"a34.1.jpg","qora":"a34.2.jpg"},stock:9,badge:"HOT",rating:4.6,specs:{engine:"265cc",speed:"130 km/h",weight:"152 kg",fuel:"Benzin"},description:"Olov rangi.",soldCount:0},
    {id:35,name:"SkilMaxx Amethyst A35",category:"premium",price:6499,colors:["binafsha"],colorImages:{"binafsha":"a35.1.jpg"},stock:5,badge:"EXCLUSIVE",rating:4.8,specs:{engine:"500cc",speed:"162 km/h",weight:"192 kg",fuel:"Benzin"},description:"Ametist toshi.",soldCount:0},
    {id:36,name:"SkilMaxx Classic C36",category:"shahar",price:2999,colors:["kulrang"],colorImages:{"kulrang":"a36.1.jpg"},stock:18,badge:null,rating:4.3,specs:{engine:"125cc",speed:"80 km/h",weight:"98 kg",fuel:"Benzin"},description:"Klassik dizayn.",soldCount:0},
    {id:37,name:"SkilMaxx Titan Dark T37",category:"offroad",price:5399,colors:["kulrang","qora"],colorImages:{"kulrang":"a37.1.jpg","qora":"a37.2.jpg"},stock:6,badge:"YANGI",rating:4.8,specs:{engine:"430cc",speed:"120 km/h",weight:"178 kg",fuel:"Benzin"},description:"Titan kuchi.",soldCount:0}
  ];
}

// ─── SYNC HELPERS ─────────────────────────────────────────────
function saveAndSync(products, categories) {
  localStorage.setItem('skilmax_products', JSON.stringify(products));
  if (categories) localStorage.setItem('skilmax_categories', JSON.stringify(categories));
  window.dispatchEvent(new Event('productsUpdated'));
  window.dispatchEvent(new Event('categoriesUpdated'));
}

// ═══════════════════════════════════════════════════════════════
export default function Admin() {
  const [authed,   setAuthed]   = useState(false);
  const [pass,     setPass]     = useState('');
  const [passErr,  setPassErr]  = useState('');
  const [tab,      setTab]      = useState('dashboard');
  const [currency, setCurrency] = useState('EUR');

  const [products,   setProducts]   = useState([]);
  const [orders,     setOrders]     = useState([]);
  const [users,      setUsers]      = useState([]);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  const [search,    setSearch]    = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [chartPeriod, setChartPeriod] = useState('day');

  // Product modal state
  const [showProd,   setShowProd]   = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form,       setForm]       = useState(blankForm());
  const [imgFiles,   setImgFiles]   = useState({}); // color → base64
  const fileRefs = useRef({});

  // Category modal
  const [showCatModal, setShowCatModal] = useState(false);
  const [catForm, setCatForm] = useState({label:'',icon:'⚡',color:'#ff2d2d'});
  const [editCatId, setEditCatId] = useState(null);

  // User modal
  const [showUserModal, setShowUserModal] = useState(false);
  const [selUser,       setSelUser]       = useState(null);

  // Toast
  const [toast, setToast] = useState(null);
  const showToast = (msg, type='success') => {
    setToast({msg,type});
    setTimeout(()=>setToast(null), 2800);
  };

  // ── LOAD ────────────────────────────────────────────────────
  const loadAll = useCallback(() => {
    // products
    const ps = localStorage.getItem('skilmax_products');
    if (ps) { const arr=JSON.parse(ps); setProducts(arr.length>0?arr:getDefaultProducts()); }
    else { const d=getDefaultProducts(); setProducts(d); localStorage.setItem('skilmax_products',JSON.stringify(d)); }
    // orders
    const os = localStorage.getItem('skilmax_orders');
    setOrders(os ? JSON.parse(os) : []);
    // users — also collect from skilmax_user (Home3)
    const singleUser = localStorage.getItem('skilmax_user');
    const usersArr   = localStorage.getItem('skilmax_users');
    let allUsers = usersArr ? JSON.parse(usersArr) : [{id:1,name:'Admin',email:'admin@skilmax.uz',phone:'+998901234567',registeredAt:new Date().toISOString()}];
    if (singleUser) {
      const u = JSON.parse(singleUser);
      if (!allUsers.find(x=>x.email===u.email)) { allUsers = [u,...allUsers]; localStorage.setItem('skilmax_users',JSON.stringify(allUsers)); }
    }
    setUsers(allUsers);
    // categories
    const cats = localStorage.getItem('skilmax_categories');
    if (cats) setCategories(JSON.parse(cats));
    // currency
    const cur = localStorage.getItem('skilmax_currency');
    if (cur && CURRENCIES[cur]) setCurrency(cur);
  }, []);

  useEffect(() => { if (authed) loadAll(); }, [authed, loadAll]);

  // Listen for Home3 user registration
  useEffect(() => {
    const onStorage = () => loadAll();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [loadAll]);

  // ── CURRENCY ────────────────────────────────────────────────
  const changeCurrency = c => {
    setCurrency(c);
    localStorage.setItem('skilmax_currency', c);
    window.dispatchEvent(new CustomEvent('currencyChanged', {detail:c}));
  };

  // ── PRODUCT SAVE ────────────────────────────────────────────
  const saveProd = async () => {
    if (!form.name.trim())                  { showToast('Nomi kiritilishi shart!','error'); return; }
    if (!form.priceEur||isNaN(+form.priceEur)){ showToast('Narx kiritilishi shart!','error'); return; }
    if (!form.colors.length)                { showToast('Kamida 1 rang tanlang!','error'); return; }

    // merge colorImages: existing + new uploads
    const colorImages = {};
    for (const c of form.colors) {
      colorImages[c] = imgFiles[c] || form.colorImages?.[c] || '';
    }

    const prod = {
      id: editTarget ? editTarget.id : Date.now(),
      name: form.name.trim(), category: form.category,
      price: parseFloat(form.priceEur),
      colors: form.colors, colorImages,
      stock: parseInt(form.stock)||10,
      badge: form.badge||null, rating: parseFloat(form.rating)||4.5,
      specs: form.specs, description: form.description.trim()||'Yangi mahsulot.',
      soldCount: editTarget?.soldCount||0,
      createdAt: editTarget?.createdAt||new Date().toISOString(),
    };

    const updated = editTarget
      ? products.map(p=>p.id===editTarget.id?prod:p)
      : [prod,...products];

    setProducts(updated);
    saveAndSync(updated, null);
    showToast(editTarget ? 'Mahsulot yangilandi ✓' : 'Mahsulot qo\'shildi ✓');
    closeProdModal();
  };

  const deleteProd = id => {
    const updated = products.filter(p=>p.id!==id);
    setProducts(updated); saveAndSync(updated, null);
    showToast('Mahsulot o\'chirildi');
  };

  const openEdit = p => {
    setEditTarget(p);
    setForm({name:p.name,category:p.category,priceEur:String(p.price),
      description:p.description||'',badge:p.badge||'',rating:p.rating||4.5,
      stock:p.stock||10,colors:[...(p.colors||[])],colorImages:{...(p.colorImages||{})},
      specs:{...(p.specs||{engine:'',speed:'',weight:'',fuel:'Benzin'})}});
    setImgFiles({});
    setShowProd(true);
  };
  const openAdd = () => { setEditTarget(null); setForm(blankForm()); setImgFiles({}); setShowProd(true); };
  const closeProdModal = () => { setShowProd(false); setEditTarget(null); setForm(blankForm()); setImgFiles({}); };

  // ── COLOR TOGGLE ─────────────────────────────────────────────
  const toggleColor = name => {
    setForm(prev => {
      if (prev.colors.includes(name)) {
        const cols = prev.colors.filter(c=>c!==name);
        const imgs = {...prev.colorImages}; delete imgs[name];
        return {...prev, colors:cols, colorImages:imgs};
      }
      return {...prev, colors:[...prev.colors, name]};
    });
  };

  // ── FILE UPLOAD per color ────────────────────────────────────
  const handleFileUpload = async (color, files) => {
    if (!files?.length) return;
    const results = {};
    for (const f of Array.from(files)) {
      const b = await b64(f);
      results[color] = b; // last file wins (or could do array)
    }
    setImgFiles(prev=>({...prev,...results}));
    showToast(`${color} rasmi yuklandi ✓`);
  };

  // ── ORDER STATUS ─────────────────────────────────────────────
  const updateOrderStatus = (id, status) => {
    const upd = orders.map(o=>o.id===id?{...o,status}:o);
    setOrders(upd); localStorage.setItem('skilmax_orders',JSON.stringify(upd));
  };
  const deleteOrder = id => {
    const upd = orders.filter(o=>o.id!==id);
    setOrders(upd); localStorage.setItem('skilmax_orders',JSON.stringify(upd));
    showToast('Zakaz o\'chirildi');
  };

  // ── CATEGORIES ───────────────────────────────────────────────
  const openAddCat  = () => { setEditCatId(null); setCatForm({label:'',icon:'⚡',color:'#ff2d2d'}); setShowCatModal(true); };
  const openEditCat = c  => { setEditCatId(c.id); setCatForm({label:c.label,icon:c.icon,color:c.color}); setShowCatModal(true); };
  const saveCat = () => {
    if (!catForm.label.trim()) { showToast('Nomi kiritilishi shart!','error'); return; }
    let updated;
    if (editCatId) {
      updated = categories.map(c=>c.id===editCatId?{...c,...catForm}:c);
    } else {
      const id = catForm.label.toLowerCase().replace(/\s+/g,'_')+'_'+Date.now();
      updated = [...categories, {id, ...catForm, custom:true}];
    }
    setCategories(updated);
    localStorage.setItem('skilmax_categories', JSON.stringify(updated));
    window.dispatchEvent(new Event('categoriesUpdated'));
    showToast(editCatId ? 'Kategoriya yangilandi ✓' : 'Kategoriya qo\'shildi ✓');
    setShowCatModal(false);
  };
  const deleteCat = id => {
    const updated = categories.filter(c=>c.id!==id);
    setCategories(updated);
    localStorage.setItem('skilmax_categories', JSON.stringify(updated));
    window.dispatchEvent(new Event('categoriesUpdated'));
    showToast('Kategoriya o\'chirildi');
  };

  // ── STATS ─────────────────────────────────────────────────────
  const now      = new Date();
  const todayStr = now.toDateString();
  const totalRev = orders.reduce((s,o)=>s+(o.total||0),0);
  const todayOrd = orders.filter(o=>new Date(o.date).toDateString()===todayStr);
  const weekOrd  = orders.filter(o=>now-new Date(o.date)<=7*86400000);
  const monthOrd = orders.filter(o=>now-new Date(o.date)<=30*86400000);
  const pendOrd  = orders.filter(o=>(o.status||'pending')==='pending');
  const avgOrd   = orders.length?totalRev/orders.length:0;

  // ── CHART DATA ────────────────────────────────────────────────
  const getChartDays = useCallback((period) => {
    if (period==='day') {
      return Array.from({length:7},(_,i)=>{
        const d = new Date(now.getTime()-(6-i)*86400000);
        const ds = d.toDateString();
        const day = orders.filter(o=>new Date(o.date).toDateString()===ds);
        return {label:d.toLocaleDateString('uz',{weekday:'short'}),count:day.length,rev:day.reduce((s,o)=>s+(o.total||0),0)};
      });
    }
    if (period==='month') {
      return Array.from({length:12},(_,i)=>{
        const mo = orders.filter(o=>new Date(o.date).getMonth()===i && new Date(o.date).getFullYear()===now.getFullYear());
        return {label:`${i+1}-oy`,count:mo.length,rev:mo.reduce((s,o)=>s+(o.total||0),0)};
      });
    }
    if (period==='hour') {
      return Array.from({length:24},(_,i)=>{
        const ho = orders.filter(o=>new Date(o.date).getHours()===i&&new Date(o.date).toDateString()===todayStr);
        return {label:`${i}:00`,count:ho.length,rev:ho.reduce((s,o)=>s+(o.total||0),0)};
      });
    }
    // year
    return Array.from({length:5},(_,i)=>{
      const yr = now.getFullYear()-4+i;
      const yo = orders.filter(o=>new Date(o.date).getFullYear()===yr);
      return {label:String(yr),count:yo.length,rev:yo.reduce((s,o)=>s+(o.total||0),0)};
    });
  }, [orders, now, todayStr]);

  const chartDays = getChartDays(chartPeriod);
  const maxCount  = Math.max(...chartDays.map(d=>d.count),1);
  const maxRev    = Math.max(...chartDays.map(d=>d.rev),1);

  // ── FILTER ───────────────────────────────────────────────────
  const filteredProds = products.filter(p=>
    (catFilter==='all'||p.category===catFilter) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // ─────────────────────────────────────────────────────────────
  // LOGIN
  // ─────────────────────────────────────────────────────────────
  if (!authed) return (
    <div className="ap-login">
      <div className="ap-login-card">
        <div className="ap-login-logo">
          <div className="ap-logo-icon">SK</div>
          <h2>SKILMAXX</h2>
          <span>Admin Panel v4.0</span>
        </div>
        <form onSubmit={e=>{e.preventDefault();pass===ADMIN_PASS?(setAuthed(true),setPassErr('')):setPassErr('Parol noto\'g\'ri!')}}>
          <input type="password" className="ap-login-input" placeholder="Admin paroli" value={pass}
            onChange={e=>setPass(e.target.value)} autoFocus />
          {passErr && <div className="ap-login-err">{passErr}</div>}
          <button type="submit" className="ap-login-btn">Kirish →</button>
        </form>
        <div className="ap-login-hint">Parol: admin123</div>
      </div>
    </div>
  );

  // ─────────────────────────────────────────────────────────────
  // MAIN LAYOUT
  // ─────────────────────────────────────────────────────────────
  const tabLabels = {dashboard:'Dashboard',products:'Mahsulotlar',orders:'Zakazlar',users:'Foydalanuvchilar',categories:'Kategoriyalar',analytics:'Analitika',settings:'Sozlamalar'};

  return (
    <div className="ap-root">

      {/* ══ SIDEBAR ══ */}
      <aside className="ap-sidebar">
        <div className="ap-sb-logo">
          <div className="ap-logo-icon">SK</div>
          <div><div className="ap-sb-title">SKILMAXX</div><div className="ap-sb-sub">ADMIN v4</div></div>
        </div>

        <nav className="ap-sb-nav">
          {[
            {id:'dashboard', icon:'◈', label:'Dashboard'},
            {id:'products',  icon:'⊕', label:'Mahsulotlar', count:products.length},
            {id:'orders',    icon:'◎', label:'Zakazlar', badge:pendOrd.length},
            {id:'categories',icon:'▦', label:'Kategoriyalar', count:categories.length},
            {id:'users',     icon:'◉', label:'Foydalanuvchilar', count:users.length},
            {id:'analytics', icon:'◇', label:'Analitika'},
            {id:'settings',  icon:'⊗', label:'Sozlamalar'},
          ].map(item=>(
            <button key={item.id} className={`ap-nav-btn ${tab===item.id?'active':''}`} onClick={()=>setTab(item.id)}>
              <span className="ap-nav-icon">{item.icon}</span>
              <span className="ap-nav-label">{item.label}</span>
              {item.count!=null && <span className="ap-nav-count">{item.count}</span>}
              {item.badge>0     && <span className="ap-nav-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>

        <div className="ap-sb-footer">
          <div className="ap-currency-row">
            <span className="ap-currency-label">Valyuta</span>
            <div className="ap-currency-btns">
              {Object.keys(CURRENCIES).map(c=>(
                <button key={c} className={`ap-cur-btn ${currency===c?'active':''}`} onClick={()=>changeCurrency(c)}>{c}</button>
              ))}
            </div>
          </div>
          <button className="ap-logout-btn" onClick={()=>setAuthed(false)}>◁ Chiqish</button>
          <div className="ap-version">© 2025 Skilmaxx Admin v4.0</div>
        </div>
      </aside>

      {/* ══ MAIN ══ */}
      <main className="ap-main">

        {/* HEADER */}
        <div className="ap-header">
          <div>
            <h1 className="ap-header-title">{tabLabels[tab]}</h1>
            <p className="ap-header-sub">Skilmaxx · {new Date().toLocaleDateString('uz-UZ',{year:'numeric',month:'long',day:'numeric'})}</p>
          </div>
          <div className="ap-header-right">
            <div className="ap-cur-display">{CURRENCIES[currency].label}</div>
            <div className="ap-avatar">👨‍💼</div>
          </div>
        </div>

        {/* ════ DASHBOARD ════ */}
        {tab==='dashboard' && (
          <div className="ap-dashboard">
            <div className="ap-stats-4">
              {[
                {icon:'◈',label:'Jami zakazlar',val:orders.length},
                {icon:'◉',label:'Jami daromad',val:fmt(totalRev,currency)},
                {icon:'⊕',label:'Mahsulotlar',val:products.length},
                {icon:'◎',label:'Kutilayotgan',val:pendOrd.length},
              ].map((s,i)=>(
                <div key={i} className="ap-stat-card">
                  <span className="ap-stat-icon">{s.icon}</span>
                  <div><div className="ap-stat-val">{s.val}</div><div className="ap-stat-lbl">{s.label}</div></div>
                </div>
              ))}
            </div>
            <div className="ap-stats-3">
              {[
                {label:'Bugungi',count:todayOrd.length,rev:todayOrd.reduce((s,o)=>s+(o.total||0),0)},
                {label:'Haftalik',count:weekOrd.length,rev:weekOrd.reduce((s,o)=>s+(o.total||0),0)},
                {label:'Oylik',count:monthOrd.length,rev:monthOrd.reduce((s,o)=>s+(o.total||0),0)},
              ].map((s,i)=>(
                <div key={i} className="ap-period-card">
                  <div className="ap-period-label">{s.label}</div>
                  <div className="ap-period-count">{s.count} ta</div>
                  <div className="ap-period-rev">{fmt(s.rev,currency)}</div>
                </div>
              ))}
            </div>
            {/* Chart */}
            <div className="ap-chart-box">
              <div className="ap-chart-title">So'nggi 7 kun · Zakazlar</div>
              <div className="ap-chart-bars">
                {chartDays.map((d,i)=>(
                  <div key={i} className="ap-chart-col">
                    <div className="ap-chart-val">{d.count}</div>
                    <div className="ap-bar-wrap"><div className="ap-bar" style={{height:`${(d.count/maxCount)*140}px`}}/></div>
                    <div className="ap-chart-lbl">{d.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Recent orders */}
            <div className="ap-section-box">
              <div className="ap-section-hdr"><h3>So'nggi zakazlar</h3></div>
              <div className="ap-table-wrap">
                <table className="ap-table">
                  <thead><tr><th>Mahsulot</th><th>Mijoz</th><th>Summa</th><th>Sana</th><th>Holat</th></tr></thead>
                  <tbody>
                    {orders.slice(0,8).map(o=>{
                      const si=getSt(o.status||'pending');
                      return <tr key={o.id}>
                        <td>{o.productName}</td>
                        <td>{o.name||o.email||'—'}</td>
                        <td className="ap-td-price">{fmt(o.total||0,currency)}</td>
                        <td className="ap-td-dim">{new Date(o.date).toLocaleDateString()}</td>
                        <td><span className="ap-status-chip" style={{color:si.color,borderColor:si.color+'44',background:si.color+'16'}}>{si.label}</span></td>
                      </tr>;
                    })}
                    {!orders.length&&<tr><td colSpan="5" className="ap-td-empty">Hali zakazlar yo'q</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ════ PRODUCTS ════ */}
        {tab==='products' && (
          <div className="ap-products">
            <div className="ap-toolbar">
              <div className="ap-search-wrap">
                <span className="ap-search-icon">⊕</span>
                <input className="ap-search" placeholder="Qidirish..." value={search} onChange={e=>setSearch(e.target.value)}/>
              </div>
              <select className="ap-select" value={catFilter} onChange={e=>setCatFilter(e.target.value)}>
                <option value="all">Barcha kategoriya</option>
                {categories.map(c=><option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
              </select>
              <button className="ap-btn-primary" onClick={openAdd}>+ Yangi mahsulot</button>
            </div>
            <div className="ap-table-wrap">
              <table className="ap-table ap-prod-table">
                <thead>
                  <tr><th>#</th><th>Rasm</th><th>Nomi</th><th>Kat.</th><th>EUR</th><th>{currency}</th>
                  <th>Ranglar</th><th>Stok</th><th>Badge</th><th>★</th><th>⚙</th></tr>
                </thead>
                <tbody>
                  {filteredProds.map((p,i)=>{
                    const cat = categories.find(c=>c.id===p.category);
                    const firstImg = p.colorImages?.[p.colors?.[0]];
                    return <tr key={p.id} className="ap-prod-row">
                      <td className="ap-td-dim">{i+1}</td>
                      <td>
                        {firstImg
                          ? <img className="ap-thumb-img" src={firstImg} alt={p.name} onError={e=>e.target.style.display='none'}/>
                          : <div className="ap-thumb-ph">🏍</div>}
                      </td>
                      <td>
                        <div className="ap-prod-name">{p.name}</div>
                        <div className="ap-prod-desc">{p.description?.slice(0,38)}…</div>
                      </td>
                      <td><span className="ap-cat-tag" style={{borderColor:cat?.color+'44',color:cat?.color}}>{cat?.icon} {cat?.label||p.category}</span></td>
                      <td className="ap-td-price">€{p.price.toLocaleString()}</td>
                      <td className="ap-td-price">{fmt(p.price,currency)}</td>
                      <td>
                        <div className="ap-color-row">
                          {(p.colors||[]).map(c=><span key={c} className="ap-color-pip" style={{background:hexOf(c)}} title={c}/>)}
                        </div>
                      </td>
                      <td><span className={`ap-stock-chip ${p.stock<5?'low':''}`}>{p.stock}</span></td>
                      <td>{p.badge?<span className="ap-badge-chip">{p.badge}</span>:<span className="ap-td-dim">—</span>}</td>
                      <td className="ap-td-dim">{p.rating}★</td>
                      <td>
                        <div className="ap-row-actions">
                          <button className="ap-btn-edit" onClick={()=>openEdit(p)}>✎</button>
                          <button className="ap-btn-del"  onClick={()=>deleteProd(p.id)}>✕</button>
                        </div>
                      </td>
                    </tr>;
                  })}
                  {!filteredProds.length&&<tr><td colSpan="11" className="ap-td-empty">Mahsulot topilmadi</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ════ ORDERS ════ */}
        {tab==='orders' && (
          <div className="ap-orders">
            <div className="ap-order-stats-row">
              {[{label:'Jami',val:orders.length},{label:'Bugungi',val:todayOrd.length},
                {label:'Kutilmoqda',val:pendOrd.length},{label:'Jami daromad',val:fmt(totalRev,currency)},
                {label:"O'rtacha",val:fmt(avgOrd,currency)}
              ].map((s,i)=>(
                <div key={i} className="ap-order-stat">
                  <div className="ap-order-stat-val">{s.val}</div>
                  <div className="ap-order-stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="ap-table-wrap">
              <table className="ap-table">
                <thead><tr><th>Mahsulot</th><th>Rang</th><th>Miqdor</th><th>Summa</th><th>Mijoz</th><th>Tel</th><th>Sana</th><th>Holat</th><th>×</th></tr></thead>
                <tbody>
                  {orders.map(o=>{
                    const si=getSt(o.status||'pending');
                    return <tr key={o.id}>
                      <td>{o.productName}</td>
                      <td><div className="ap-color-name-row"><span className="ap-color-pip sm" style={{background:hexOf(o.color)}}/>{o.color}</div></td>
                      <td>{o.quantity}</td>
                      <td className="ap-td-price">{fmt(o.total||0,currency)}</td>
                      <td>{o.name||'—'}</td>
                      <td className="ap-td-dim">{o.phone||'—'}</td>
                      <td className="ap-td-dim">{new Date(o.date).toLocaleDateString()}</td>
                      <td>
                        <select className="ap-status-select" value={o.status||'pending'}
                          onChange={e=>updateOrderStatus(o.id,e.target.value)} style={{color:si.color}}>
                          {ORDER_STATUSES.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
                        </select>
                      </td>
                      <td><button className="ap-btn-del sm" onClick={()=>deleteOrder(o.id)}>✕</button></td>
                    </tr>;
                  })}
                  {!orders.length&&<tr><td colSpan="9" className="ap-td-empty">Hali zakazlar yo'q</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ════ CATEGORIES ════ */}
        {tab==='categories' && (
          <div className="ap-categories">
            <div className="ap-toolbar">
              <h3 className="ap-section-title">Kategoriyalar boshqaruvi</h3>
              <button className="ap-btn-primary" onClick={openAddCat}>+ Yangi kategoriya</button>
            </div>
            <div className="ap-cats-grid">
              {categories.map(cat=>{
                const cnt = products.filter(p=>p.category===cat.id).length;
                return (
                  <div key={cat.id} className="ap-cat-card" style={{'--cc':cat.color}}>
                    <div className="ap-cat-card-icon">{cat.icon}</div>
                    <div className="ap-cat-card-info">
                      <div className="ap-cat-card-name">{cat.label}</div>
                      <div className="ap-cat-card-count">{cnt} mahsulot</div>
                    </div>
                    <div className="ap-cat-card-actions">
                      <button className="ap-btn-edit" onClick={()=>openEditCat(cat)}>✎</button>
                      {cat.custom && <button className="ap-btn-del" onClick={()=>deleteCat(cat.id)}>✕</button>}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="ap-cat-note">
              <span>◎</span> Default kategoriyalarni o'chirib bo'lmaydi. Yangi kategoriya qo'shish mumkin.
            </div>
          </div>
        )}

        {/* ════ USERS ════ */}
        {tab==='users' && (
          <div className="ap-users">
            <div className="ap-table-wrap">
              <table className="ap-table">
                <thead><tr><th>#</th><th>Ism</th><th>Email</th><th>Telefon</th><th>Zakazlar</th><th>Sana</th><th>▸</th></tr></thead>
                <tbody>
                  {users.map((u,i)=>{
                    const uOrd = orders.filter(o=>o.email===u.email||o.phone===u.phone);
                    return <tr key={u.id}>
                      <td className="ap-td-dim">{i+1}</td>
                      <td>{u.name}</td>
                      <td className="ap-td-dim">{u.email}</td>
                      <td className="ap-td-dim">{u.phone||'—'}</td>
                      <td><span className="ap-order-count-chip">{uOrd.length}</span></td>
                      <td className="ap-td-dim">{new Date(u.registeredAt).toLocaleDateString()}</td>
                      <td><button className="ap-btn-view" onClick={()=>{setSelUser({...u,orders:uOrd});setShowUserModal(true);}}>▸</button></td>
                    </tr>;
                  })}
                  {!users.length&&<tr><td colSpan="7" className="ap-td-empty">Foydalanuvchilar yo'q</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ════ ANALYTICS ════ */}
        {tab==='analytics' && (
          <div className="ap-analytics">
            <div className="ap-chart-period-btns">
              {['hour','day','month','year'].map(p=>(
                <button key={p} className={`ap-period-btn ${chartPeriod===p?'active':''}`} onClick={()=>setChartPeriod(p)}>
                  {{hour:'Soatlik',day:'Kunlik',month:'Oylik',year:'Yillik'}[p]}
                </button>
              ))}
            </div>
            <div className="ap-analytics-grid">
              <div className="ap-chart-box wide">
                <div className="ap-chart-title">Zakazlar soni</div>
                <div className="ap-chart-bars">
                  {chartDays.map((d,i)=>(
                    <div key={i} className="ap-chart-col">
                      <div className="ap-chart-val">{d.count}</div>
                      <div className="ap-bar-wrap"><div className="ap-bar" style={{height:`${(d.count/maxCount)*140}px`}}/></div>
                      <div className="ap-chart-lbl">{d.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ap-chart-box wide">
                <div className="ap-chart-title">Daromad ({currency})</div>
                <div className="ap-chart-bars">
                  {chartDays.map((d,i)=>(
                    <div key={i} className="ap-chart-col">
                      <div className="ap-chart-val" style={{fontSize:10}}>{fmt(d.rev,currency)}</div>
                      <div className="ap-bar-wrap"><div className="ap-bar rev" style={{height:`${(d.rev/maxRev)*140}px`}}/></div>
                      <div className="ap-chart-lbl">{d.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ap-chart-box">
                <div className="ap-chart-title">Umumiy ko'rsatkichlar</div>
                {[['Jami zakazlar',orders.length],['Jami daromad',fmt(totalRev,currency)],
                  ["O'rtacha zakaz",fmt(avgOrd,currency)],['Mahsulotlar',products.length],
                  ['Kutilayotgan',pendOrd.length],['Kategoriyalar',categories.length],
                  ["O'rtacha reyting",(products.reduce((s,p)=>s+p.rating,0)/Math.max(products.length,1)).toFixed(1)+' ★']
                ].map(([k,v],i)=>(
                  <div key={i} className="ap-summary-row">
                    <span className="ap-td-dim">{k}</span>
                    <span className="ap-summary-val">{v}</span>
                  </div>
                ))}
              </div>
              <div className="ap-chart-box">
                <div className="ap-chart-title">Kategoriya bo'yicha</div>
                {categories.map(cat=>{
                  const cnt = products.filter(p=>p.category===cat.id).length;
                  const pct = products.length?Math.round(cnt/products.length*100):0;
                  return (
                    <div key={cat.id} className="ap-cat-row">
                      <span>{cat.icon} {cat.label}</span>
                      <div className="ap-cat-bar-wrap"><div className="ap-cat-bar" style={{width:`${pct}%`,background:cat.color}}/></div>
                      <span className="ap-td-dim">{cnt}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ════ SETTINGS ════ */}
        {tab==='settings' && (
          <div className="ap-settings">
            <div className="ap-settings-card">
              <h3>Valyuta sozlamalari</h3>
              <p className="ap-settings-desc">Tanlangan valyuta mahsulotlar sahifasi va zakazlarda ko'rinadi.</p>
              <div className="ap-currency-big-row">
                {Object.entries(CURRENCIES).map(([code,info])=>(
                  <button key={code} className={`ap-cur-big-btn ${currency===code?'active':''}`} onClick={()=>changeCurrency(code)}>
                    <div className="ap-cur-symbol">{info.symbol}</div>
                    <div className="ap-cur-code">{code}</div>
                    <div className="ap-cur-lbl">{info.label}</div>
                    <div className="ap-cur-rate">1 EUR = {info.rate.toLocaleString()} {code}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="ap-settings-card">
              <h3>Ma'lumotlarni tiklash</h3>
              <p className="ap-settings-desc">37 ta default mahsulotni qayta yuklaydi. Barcha o'zgarishlar o'chadi.</p>
              <button className="ap-btn-danger" onClick={()=>{
                const d=getDefaultProducts(); setProducts(d);
                saveAndSync(d,null); showToast('37 ta mahsulot tiklandi ✓');
              }}>↺ 37 ta mahsulotni tiklash</button>
            </div>
            <div className="ap-settings-card">
              <h3>Sinxronizatsiya</h3>
              <p className="ap-settings-desc">Products (Sd7) va Home3 bilan manual sinxronlash.</p>
              <button className="ap-btn-primary" onClick={()=>{
                window.dispatchEvent(new Event('productsUpdated'));
                window.dispatchEvent(new Event('categoriesUpdated'));
                showToast('Sinxronlandi ✓');
              }}>⟳ Hozir sinxronlash</button>
            </div>
          </div>
        )}

      </main>

      {/* ══════════════════════════════════════════
          PRODUCT MODAL
      ══════════════════════════════════════════ */}
      {showProd && (
        <div className="ap-modal-overlay" onClick={closeProdModal}>
          <div className="ap-modal" onClick={e=>e.stopPropagation()}>
            <div className="ap-modal-header">
              <h3>{editTarget?'✎ Tahrirlash':'+ Yangi mahsulot'}</h3>
              <button className="ap-modal-close" onClick={closeProdModal}>✕</button>
            </div>
            <div className="ap-modal-body">

              {/* Row 1: name + category */}
              <div className="ap-form-2col">
                <div className="ap-field">
                  <label>Mahsulot nomi *</label>
                  <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="SkilMaxx Viper X1"/>
                </div>
                <div className="ap-field">
                  <label>Kategoriya *</label>
                  <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
                    {categories.map(c=><option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                  </select>
                </div>
              </div>

              {/* Row 2: price + stock */}
              <div className="ap-form-2col">
                <div className="ap-field">
                  <label>Narx (EUR) *</label>
                  <input type="number" value={form.priceEur} onChange={e=>setForm({...form,priceEur:e.target.value})} placeholder="4299"/>
                  {form.priceEur && !isNaN(+form.priceEur) && (
                    <div className="ap-price-preview">
                      {Object.entries(CURRENCIES).map(([c,info])=>(
                        <span key={c}>{c}: {info.symbol}{Math.round(+form.priceEur*info.rate).toLocaleString()}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="ap-field">
                  <label>Stok miqdori</label>
                  <input type="number" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})} min="0"/>
                </div>
              </div>

              {/* Row 3: badge + rating */}
              <div className="ap-form-2col">
                <div className="ap-field">
                  <label>Badge</label>
                  <select value={form.badge} onChange={e=>setForm({...form,badge:e.target.value})}>
                    {BADGES.map(b=><option key={b} value={b}>{b||'(Yo\'q)'}</option>)}
                  </select>
                </div>
                <div className="ap-field">
                  <label>Reyting (1–5)</label>
                  <input type="number" step="0.1" min="1" max="5" value={form.rating} onChange={e=>setForm({...form,rating:e.target.value})}/>
                </div>
              </div>

              {/* Description */}
              <div className="ap-field">
                <label>Tavsif</label>
                <textarea rows={2} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Mahsulot haqida..."/>
              </div>

              {/* Specs */}
              <div className="ap-specs-section">
                <div className="ap-specs-title">Texnik xususiyatlar</div>
                <div className="ap-form-4col">
                  {[['engine','Dvigatel','250cc'],['speed','Tezlik','120 km/h'],
                    ['weight','Og\'irlik','145 kg']].map(([k,lbl,ph])=>(
                    <div key={k} className="ap-field">
                      <label>{lbl}</label>
                      <input value={form.specs[k]||''} onChange={e=>setForm({...form,specs:{...form.specs,[k]:e.target.value}})} placeholder={ph}/>
                    </div>
                  ))}
                  <div className="ap-field">
                    <label>Yoqilg'i</label>
                    <select value={form.specs.fuel} onChange={e=>setForm({...form,specs:{...form.specs,fuel:e.target.value}})}>
                      {FUELS.map(f=><option key={f}>{f}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Color grid */}
              <div className="ap-field">
                <label>Ranglar (bir nechta tanlash) *</label>
                <div className="ap-color-grid">
                  {COLOR_OPTIONS.map(co=>{
                    const sel = form.colors.includes(co.name);
                    return <button key={co.name} type="button"
                      className={`ap-color-btn ${sel?'selected':''}`}
                      style={{'--c':co.hex}} onClick={()=>toggleColor(co.name)} title={co.name}>
                      {sel && <span className="ap-color-check">✓</span>}
                    </button>;
                  })}
                </div>
                <div className="ap-selected-colors">
                  {form.colors.map(c=><span key={c} className="ap-sel-color-chip" style={{background:hexOf(c)}}>{c}</span>)}
                </div>
              </div>

              {/* Image upload per color — desktop file picker */}
              {form.colors.length > 0 && (
                <div className="ap-field">
                  <label>Rasm yuklash — har bir rang uchun (desktop)</label>
                  <div className="ap-img-upload-grid">
                    {form.colors.map(c=>{
                      const preview = imgFiles[c] || form.colorImages?.[c];
                      return (
                        <div key={c} className="ap-img-upload-card">
                          <div className="ap-img-upload-top">
                            <span className="ap-img-color-pip" style={{background:hexOf(c)}}/>
                            <span className="ap-img-color-name">{c}</span>
                          </div>
                          {/* Hidden file input */}
                          <input
                            type="file" accept="image/*" multiple
                            ref={el=>fileRefs.current[c]=el}
                            style={{display:'none'}}
                            onChange={e=>handleFileUpload(c,e.target.files)}
                          />
                          {/* Click area */}
                          <div className={`ap-img-dropzone ${preview?'has-img':''}`}
                            onClick={()=>fileRefs.current[c]?.click()}>
                            {preview
                              ? <img src={preview} alt={c} className="ap-img-preview-thumb"
                                  onError={e=>e.target.style.display='none'}/>
                              : <div className="ap-img-dropzone-inner">
                                  <span className="ap-img-upload-icon">⊕</span>
                                  <span>Rasm tanlash</span>
                                  <span className="ap-img-upload-hint">JPG, PNG, WEBP</span>
                                </div>
                            }
                          </div>
                          {preview && (
                            <button className="ap-img-remove-btn"
                              onClick={()=>{
                                setImgFiles(prev=>{const n={...prev};delete n[c];return n;});
                                setForm(prev=>{const imgs={...prev.colorImages};delete imgs[c];return{...prev,colorImages:imgs};});
                              }}>✕ O'chirish</button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
            <div className="ap-modal-footer">
              <button className="ap-btn-ghost" onClick={closeProdModal}>Bekor qilish</button>
              <button className="ap-btn-primary" onClick={saveProd}>
                {editTarget?'✓ Yangilash va Sd7 ga yuborish':'+ Qo\'shish va Sd7 ga yuborish'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════
          CATEGORY MODAL
      ══════════════════════════════════════════ */}
      {showCatModal && (
        <div className="ap-modal-overlay" onClick={()=>setShowCatModal(false)}>
          <div className="ap-modal sm" onClick={e=>e.stopPropagation()}>
            <div className="ap-modal-header">
              <h3>{editCatId?'✎ Kategoriya tahrirlash':'+ Yangi kategoriya'}</h3>
              <button className="ap-modal-close" onClick={()=>setShowCatModal(false)}>✕</button>
            </div>
            <div className="ap-modal-body">
              <div className="ap-form-2col">
                <div className="ap-field">
                  <label>Kategoriya nomi *</label>
                  <input value={catForm.label} onChange={e=>setCatForm({...catForm,label:e.target.value})} placeholder="Masalan: Touring"/>
                </div>
                <div className="ap-field">
                  <label>Icon (emoji)</label>
                  <input value={catForm.icon} onChange={e=>setCatForm({...catForm,icon:e.target.value})} placeholder="⚡"/>
                </div>
              </div>
              <div className="ap-field">
                <label>Rang</label>
                <div className="ap-cat-color-row">
                  {['#ff2d2d','#00ccff','#ff8800','#44ff88','#ffcc00','#cc44ff','#00ff88','#ff6b00','#4488ff'].map(col=>(
                    <button key={col} className={`ap-cat-color-btn ${catForm.color===col?'active':''}`}
                      style={{background:col}} onClick={()=>setCatForm({...catForm,color:col})}/>
                  ))}
                  <input type="color" value={catForm.color} onChange={e=>setCatForm({...catForm,color:e.target.value})} className="ap-cat-color-input"/>
                </div>
              </div>
              {/* Preview */}
              <div className="ap-cat-preview">
                <span style={{background:catForm.color+'20',border:`1px solid ${catForm.color}44`,color:catForm.color,borderRadius:999,padding:'6px 16px',fontFamily:'Orbitron',fontSize:12,fontWeight:700,letterSpacing:1}}>
                  {catForm.icon} {catForm.label||'Kategoriya'}
                </span>
              </div>
            </div>
            <div className="ap-modal-footer">
              <button className="ap-btn-ghost" onClick={()=>setShowCatModal(false)}>Bekor qilish</button>
              <button className="ap-btn-primary" onClick={saveCat}>{editCatId?'✓ Yangilash':'+ Qo\'shish'}</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ USER MODAL ══ */}
      {showUserModal && selUser && (
        <div className="ap-modal-overlay" onClick={()=>setShowUserModal(false)}>
          <div className="ap-modal sm" onClick={e=>e.stopPropagation()}>
            <div className="ap-modal-header">
              <h3>◉ {selUser.name}</h3>
              <button className="ap-modal-close" onClick={()=>setShowUserModal(false)}>✕</button>
            </div>
            <div className="ap-modal-body">
              <div className="ap-user-info">
                {[['Email',selUser.email],['Telefon',selUser.phone||'—'],["A'zo bo'lgan",new Date(selUser.registeredAt).toLocaleDateString()]].map(([k,v])=>(
                  <div key={k} className="ap-user-row"><span className="ap-td-dim">{k}</span><span>{v}</span></div>
                ))}
              </div>
              <div className="ap-user-orders-title">Zakazlar ({selUser.orders?.length||0} ta)</div>
              <div className="ap-table-wrap">
                <table className="ap-table">
                  <thead><tr><th>Mahsulot</th><th>Miqdor</th><th>Summa</th><th>Sana</th></tr></thead>
                  <tbody>
                    {(selUser.orders||[]).map(o=>(
                      <tr key={o.id}><td>{o.productName}</td><td>{o.quantity}</td>
                        <td className="ap-td-price">{fmt(o.total||0,currency)}</td>
                        <td className="ap-td-dim">{new Date(o.date).toLocaleDateString()}</td>
                      </tr>
                    ))}
                    {!selUser.orders?.length&&<tr><td colSpan="4" className="ap-td-empty">Zakazlar yo'q</td></tr>}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="ap-modal-footer">
              <button className="ap-btn-primary" onClick={()=>setShowUserModal(false)}>Yopish</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ TOAST ══ */}
      {toast && <div className={`ap-toast ${toast.type}`}>{toast.msg}</div>}
    </div>
  );
}