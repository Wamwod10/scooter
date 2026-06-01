// SD7.jsx - To'liq versiya (Admin panel bilan sinxron, localStorage dan mahsulotlarni o'qiydi)
import React, { useState, useEffect } from 'react';

// ============================================
// TELEGRAM BOT SOZLAMALARI
// ============================================
const TELEGRAM_BOT_TOKEN = "7442969242:AAEV926shu53YgtxGGxkO0-oHB6BzlsGJ4E";
const TELEGRAM_CHAT_ID = "-1003901686921";

// ============================================
// Ranglar mapping
// ============================================
const colorMap = {
  'kulrang': '#888888', 'oq': '#f5f5f5', 'to\'q yashil': '#1b5e20', 'toq yashil': '#1b5e20',
  'och yashil': '#4caf50', 'qora': '#111111', 'ko\'k': '#1565c0', 'kok': '#1565c0',
  'och ko\'k': '#42a5f5', 'binafsha': '#7b1fa2', 'fialetiviy': '#7b1fa2', 'yashil': '#2e7d32',
  'apelsin': '#e65100', 'orange': '#e65100', 'och kulrang': '#bdbdbd', 'oppoq': '#f5f5f5',
  'qopqora': '#0a0a0a', 'ochyashil': '#4caf50', 'toqyashil': '#1b5e20', 'qizil': '#dc143c'
};

const resolveColor = (name) => colorMap[name] || '#888888';

// Badge ranglari
const badgeColors = {
  "TOP SOTUV": ["#ff4444", "#ff8800"],
  "ECO": ["#00c853", "#00e676"],
  "YANGI": ["#2979ff", "#00b0ff"],
  "PREMIUM": ["#ffcc00", "#ff9800"],
  "HOT": ["#ff1744", "#ff6d00"],
  "EXCLUSIVE": ["#aa00ff", "#e040fb"],
  "BESTSELLER": ["#ff4444", "#ff0066"],
  "LIMITED": ["#ff00ff", "#cc00cc"]
};

const Badge = ({ text }) => {
  if (!text) return null;
  const [c1, c2] = badgeColors[text] || ["#ff4444", "#cc0000"];
  return <span style={{ background: `linear-gradient(90deg,${c1},${c2})`, color: "#fff", fontSize: 9, fontWeight: 800, padding: "3px 8px", borderRadius: 20, letterSpacing: 1 }}>{text}</span>;
};

const Stars = ({ rating }) => (
  <span style={{ color: "#ffcc00", fontSize: 12 }}>
    {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    <span style={{ color: "#888", marginLeft: 4, fontSize: 11 }}>{rating}</span>
  </span>
);

// Telegramga xabar yuborish
const sendToTelegram = async (orderData) => {
  const message = `
🛍 *YANGI ZAKAZ!* 🛍
━━━━━━━━━━━━━━━━
📦 *Mahsulot:* ${orderData.productName}
🎨 *Rang:* ${orderData.color}
🔢 *Miqdor:* ${orderData.quantity}
💰 *Summa:* ${orderData.total} $
━━━━━━━━━━━━━━━━
👤 *Mijoz ma'lumotlari:*
• Ism: ${orderData.name}
• Telefon: ${orderData.phone}
• Email: ${orderData.email || "❌ kiritilmagan"}
━━━━━━━━━━━━━━━━
⏰ *Vaqt:* ${new Date().toLocaleString()}
  `;
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message, parse_mode: 'Markdown' })
    });
    return response.ok;
  } catch (error) {
    console.error('Telegram xatosi:', error);
    return false;
  }
};

// Image Modal
const ImageModal = ({ image, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 2000, background: "rgba(0,0,0,0.95)", backdropFilter: "blur(20px)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: "90vw", maxHeight: "90vh" }}>
        <img src={image} alt="Katta rasm" style={{ maxWidth: "100%", maxHeight: "90vh", borderRadius: 16, boxShadow: "0 0 50px rgba(255,68,68,0.3)" }} />
        <button onClick={onClose} style={{ position: "absolute", top: 20, right: 20, background: "rgba(255,68,68,0.8)", border: "none", borderRadius: "50%", width: 50, height: 50, color: "#fff", fontSize: 24, cursor: "pointer" }}>✕</button>
      </div>
    </div>
  );
};

// Order Modal
const OrderModal = ({ product, colorName, qty, onClose }) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [localQty, setLocalQty] = useState(qty);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const hex = resolveColor(colorName);

  const submitOrder = async () => {
    if (!form.name || !form.phone) {
      alert("Iltimos, ism va telefon raqamni kiriting!");
      return;
    }
    setLoading(true);
    const orderData = {
      productName: product.name,
      color: colorName,
      quantity: localQty,
      total: product.price * localQty,
      name: form.name,
      phone: form.phone,
      email: form.email
    };
    const success = await sendToTelegram(orderData);

    if (success) {
      const savedOrders = localStorage.getItem('skilmax_orders');
      const orders = savedOrders ? JSON.parse(savedOrders) : [];
      const newOrder = {
        id: Date.now(),
        ...orderData,
        date: new Date().toISOString(),
        status: 'pending'
      };
      orders.push(newOrder);
      localStorage.setItem('skilmax_orders', JSON.stringify(orders));

      setSent(true);
      setTimeout(() => onClose(), 2000);
    } else {
      alert("Xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.");
    }
    setLoading(false);
  };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(160deg,#1a1a1a,#111)", border: "1px solid rgba(255,68,68,0.25)", borderRadius: 20, padding: "36px 32px", width: "min(480px,92vw)" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "50%", width: 36, height: 36, color: "#888", cursor: "pointer" }}>✕</button>
        {sent ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 56 }}>✅</div>
            <h3 style={{ color: "#fff" }}>Zakaz qabul qilindi!</h3>
            <p style={{ color: "#888", marginTop: 10 }}>Tez orada siz bilan bog'lanamiz.</p>
          </div>
        ) : (
          <>
            <h3 style={{ color: "#fff", marginBottom: 20 }}>{product.name}</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: hex, border: "2px solid rgba(255,255,255,0.2)" }} />
              <span style={{ color: "#aaa" }}>{colorName}</span>
              <span style={{ color: "#ff4444", marginLeft: "auto", fontSize: 18, fontWeight: 700 }}>{(product.price * localQty).toLocaleString()} $</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <button onClick={() => setLocalQty(q => Math.max(1, q - 1))} style={{ width: 38, height: 38, background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, color: "#ff4444", cursor: "pointer", fontSize: 20 }}>-</button>
              <span style={{ color: "#fff", fontSize: 18, minWidth: 40, textAlign: "center" }}>{localQty}</span>
              <button onClick={() => setLocalQty(q => q + 1)} style={{ width: 38, height: 38, background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8, color: "#ff4444", cursor: "pointer", fontSize: 20 }}>+</button>
              <span style={{ color: "#555", fontSize: 12 }}>Cheksiz</span>
            </div>
            <input type="text" placeholder="👤 Ismingiz *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ width: "100%", padding: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", marginBottom: 12 }} />
            <input type="tel" placeholder="📞 Telefon raqam *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ width: "100%", padding: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", marginBottom: 12 }} />
            <input type="email" placeholder="✉️ Gmail (ixtiyoriy)" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ width: "100%", padding: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", marginBottom: 20 }} />
            <button onClick={submitOrder} disabled={loading} style={{ width: "100%", padding: 14, background: "linear-gradient(90deg,#ff4444,#cc0000)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}>
              {loading ? "Yuborilmoqda..." : "🛒 Zakaz Qilish"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

// Add to Cart Button
const AddToCartButton = ({ product, colorName, colorHex, quantity, onAdded }) => {
  const [adding, setAdding] = useState(false);

  const handleAddToCart = () => {
    setAdding(true);
    const cartItem = {
      id: product.id,
      name: product.name,
      color: colorName,
      colorHex: colorHex,
      price: product.price,
      quantity: quantity || 1,
      image: product.colorImages?.[colorName] || '',
      timestamp: Date.now()
    };
    const event = new CustomEvent('addToCart', { detail: cartItem });
    window.dispatchEvent(event);
    setTimeout(() => setAdding(false), 500);
    if (onAdded) onAdded();
  };

  return (
    <button onClick={handleAddToCart} disabled={adding} style={{ background: "linear-gradient(90deg, #ff4444, #cc0000)", border: "none", borderRadius: 10, padding: "8px 14px", color: "#fff", fontWeight: 600, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}>
      {adding ? "✓" : "🛒"} {adding ? "Qo'shildi" : "Savatga"}
    </button>
  );
};

// Detail Modal
const DetailModal = ({ product, onClose }) => {
  const [colorIdx, setColorIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [showOrder, setShowOrder] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showAddSuccess, setShowAddSuccess] = useState(false);
  const colors = product.colors || ["kulrang"];
  const currentColor = colors[colorIdx];
  const currentImage = product.colorImages?.[currentColor] || '';
  const hex = resolveColor(currentColor);

  const handleAddToCart = () => {
    const cartItem = {
      id: product.id,
      name: product.name,
      color: currentColor,
      colorHex: hex,
      price: product.price,
      quantity: qty,
      image: currentImage,
      timestamp: Date.now()
    };
    window.dispatchEvent(new CustomEvent('addToCart', { detail: cartItem }));
    setShowAddSuccess(true);
    setTimeout(() => setShowAddSuccess(false), 1500);
  };

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 500, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
        <div onClick={e => e.stopPropagation()} style={{ background: "linear-gradient(160deg,#1c1c1c,#111)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 24, width: "min(950px,95vw)", maxHeight: "90vh", overflow: "auto" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><Badge text={product.badge} /><h2 style={{ color: "#fff", marginTop: 8 }}>{product.name}</h2></div>
            <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "50%", width: 40, height: 40, color: "#fff", fontSize: 20, cursor: "pointer" }}>✕</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, padding: 24 }}>
            <div>
              <div onClick={() => setSelectedImage(currentImage)} style={{ background: `linear-gradient(135deg, ${hex}44, #222)`, borderRadius: 16, aspectRatio: "4/3", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
                {currentImage ? (
                  <img src={currentImage} alt={product.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: 16 }} onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<span style="font-size:80px">🏍️</span>'; }} />
                ) : (
                  <span style={{ fontSize: 80 }}>🏍️</span>
                )}
                <div style={{ position: "absolute", bottom: 10, right: 10, background: "rgba(0,0,0,0.6)", borderRadius: 8, padding: "4px 8px", fontSize: 12, color: "#fff" }}>🔍 Kattaroq</div>
              </div>
            </div>
            <div>
              <Stars rating={product.rating} />
              <div style={{ color: "#ff4444", fontSize: 32, fontWeight: 900, margin: "15px 0" }}>{product.price.toLocaleString()} $</div>
              <p style={{ color: "#aaa", marginBottom: 20, lineHeight: 1.6 }}>{product.description}</p>
              <div style={{ marginBottom: 20 }}>
                <p style={{ color: "#666", fontSize: 12, marginBottom: 8 }}>🎨 Ranglar:</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {colors.map((c, i) => (
                    <button key={c} onClick={() => setColorIdx(i)} style={{ width: 38, height: 38, borderRadius: "50%", background: resolveColor(c), border: `3px solid ${colorIdx === i ? "#ff4444" : "rgba(255,255,255,0.2)"}`, cursor: "pointer", boxShadow: colorIdx === i ? `0 0 12px ${resolveColor(c)}` : "none" }} title={c} />
                  ))}
                </div>
                <p style={{ color: "#888", fontSize: 12, marginTop: 8 }}>Tanlangan: <span style={{ color: "#fff" }}>{currentColor}</span></p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
                {product.specs && Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} style={{ background: "rgba(255,255,255,0.04)", padding: "10px 12px", borderRadius: 10 }}>
                    <p style={{ color: "#666", fontSize: 10, textTransform: "uppercase", letterSpacing: 1 }}>{k}</p>
                    <p style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{v}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,0.05)", borderRadius: 12, overflow: "hidden" }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 44, height: 44, background: "none", border: "none", color: "#ff4444", fontSize: 22, cursor: "pointer" }}>-</button>
                  <span style={{ width: 40, textAlign: "center", color: "#fff", fontSize: 16 }}>{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} style={{ width: 44, height: 44, background: "none", border: "none", color: "#ff4444", fontSize: 22, cursor: "pointer" }}>+</button>
                </div>
                <AddToCartButton product={product} colorName={currentColor} colorHex={hex} quantity={qty} onAdded={() => {}} />
                <button onClick={() => setShowOrder(true)} style={{ padding: "12px 20px", background: "linear-gradient(90deg,#ff4444,#cc0000)", border: "none", borderRadius: 12, color: "#fff", fontWeight: 700, cursor: "pointer" }}>📞 Zakaz Qilish</button>
              </div>
              {showAddSuccess && <div style={{ marginTop: 12, color: "#44ff88", fontSize: 13, textAlign: "center", animation: "fadeOut 1.5s forwards" }}>✅ Savatga qo'shildi!</div>}
            </div>
          </div>
        </div>
      </div>
      {showOrder && <OrderModal product={product} colorName={currentColor} qty={qty} onClose={() => setShowOrder(false)} />}
      {selectedImage && <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />}
    </>
  );
};

// Product Card
const ProductCard = ({ product, onOpen }) => {
  const [hovered, setHovered] = useState(false);
  const [colorIdx, setColorIdx] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showAddSuccess, setShowAddSuccess] = useState(false);
  const colors = product.colors || ["kulrang"];
  const currentColor = colors[colorIdx];
  const currentImage = product.colorImages?.[currentColor] || '';
  const hex = resolveColor(currentColor);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const cartItem = {
      id: product.id,
      name: product.name,
      color: currentColor,
      colorHex: hex,
      price: product.price,
      quantity: 1,
      image: currentImage,
      timestamp: Date.now()
    };
    window.dispatchEvent(new CustomEvent('addToCart', { detail: cartItem }));
    setShowAddSuccess(true);
    setTimeout(() => setShowAddSuccess(false), 1500);
  };

  return (
    <>
      <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={() => onOpen(product)} style={{
        background: "linear-gradient(160deg,#1c1c1c,#141414)",
        border: `1px solid ${hovered ? "rgba(255,68,68,0.4)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 20, overflow: "hidden", cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: hovered ? "translateY(-8px) scale(1.02)" : "translateY(0)",
        boxShadow: hovered ? `0 24px 60px rgba(0,0,0,0.7), 0 0 40px ${hex}40` : "0 4px 20px rgba(0,0,0,0.4)",
        position: "relative"
      }}>
        <div style={{ position: "absolute", top: 12, right: 12, zIndex: 10 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff4444" strokeWidth="2" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" }}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
        <div style={{ position: "relative", height: 200, background: `linear-gradient(135deg, ${hex}33, #1a1a1a)`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          {currentImage ? (
            <img src={currentImage} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s", transform: hovered ? "scale(1.08)" : "scale(1)" }} onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<span style="font-size:60px">🏍️</span>'; }} />
          ) : (
            <span style={{ fontSize: 60 }}>🏍️</span>
          )}
          <div onClick={(e) => { e.stopPropagation(); setShowImageModal(true); }} style={{ position: "absolute", bottom: 10, right: 10, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.2s", opacity: hovered ? 1 : 0.7 }}>
            <span style={{ fontSize: 18 }}>🔍</span>
          </div>
          <div style={{ position: "absolute", top: 12, left: 12 }}><Badge text={product.badge} /></div>
        </div>
        <div style={{ padding: "16px 18px 18px" }}>
          <h3 style={{ color: "#fff", fontSize: 15, fontWeight: 800, marginBottom: 4 }}>{product.name}</h3>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <Stars rating={product.rating} />
            <span style={{ color: "#555", fontSize: 11 }}>✅</span>
          </div>
          <div style={{ display: "flex", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
            {colors.map((c, i) => (
              <button key={c} onClick={e => { e.stopPropagation(); setColorIdx(i); }} style={{ width: 22, height: 22, borderRadius: "50%", background: resolveColor(c), border: `2px solid ${colorIdx === i ? "#ff4444" : "rgba(255,255,255,0.2)"}`, cursor: "pointer", transition: "all 0.2s" }} title={c} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ color: "#ff4444", fontSize: 22, fontWeight: 900 }}>{product.price.toLocaleString()} $</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={handleAddToCart} style={{ background: hovered ? "linear-gradient(90deg,#ff4444,#cc0000)" : "rgba(255,68,68,0.12)", border: `1px solid ${hovered ? "transparent" : "rgba(255,68,68,0.3)"}`, borderRadius: 10, padding: "8px 16px", color: hovered ? "#fff" : "#ff4444", fontSize: 12, fontWeight: 700, transition: "all 0.2s", cursor: "pointer" }}>🛒</button>
              <span style={{ background: hovered ? "linear-gradient(90deg,#ff4444,#cc0000)" : "rgba(255,68,68,0.12)", border: `1px solid ${hovered ? "transparent" : "rgba(255,68,68,0.3)"}`, borderRadius: 10, padding: "8px 16px", color: hovered ? "#fff" : "#ff4444", fontSize: 12, fontWeight: 700, transition: "all 0.2s" }}>Batafsil →</span>
            </div>
          </div>
          {showAddSuccess && <div style={{ marginTop: 10, color: "#44ff88", fontSize: 11, textAlign: "center", animation: "fadeOut 1.5s forwards" }}>✓ Savatga qo'shildi!</div>}
        </div>
      </div>
      {showImageModal && currentImage && <ImageModal image={currentImage} onClose={() => setShowImageModal(false)} />}
    </>
  );
};

// Categories
const categories = [
  { id: "all",     name: "Barchasi", icon: "⚡",  color: "#ff4444" },
  { id: "sport",   name: "Sport",    icon: "🏍️", color: "#ff4444" },
  { id: "elektr",  name: "Elektr",   icon: "⚡",  color: "#00ccff" },
  { id: "shahar",  name: "Shahar",   icon: "🏙️", color: "#ff8800" },
  { id: "offroad", name: "Off-Road", icon: "🏔️", color: "#44ff88" },
  { id: "premium", name: "Premium",  icon: "👑",  color: "#ffcc00" },
  { id: "mini",    name: "Mini",     icon: "🛵",  color: "#cc44ff" }
];

// Main Products Page Component
export default function ProductsPage() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [selected, setSelected] = useState(null);
  const [visible, setVisible] = useState(false);
  const [products, setProducts] = useState([]);

  // Versiya — narxlar o'zgartirilganda bu raqamni oshiring (masalan "v2", "v3")
  const PRODUCTS_VERSION = "v2_dollar";

  const loadProducts = () => {
    const savedVersion = localStorage.getItem('skilmax_products_version');
    const savedProducts = localStorage.getItem('skilmax_products');

    // Agar versiya eski bo'lsa yoki localStorage bo'sh bo'lsa — yangi narxlarni yoz
    if (savedVersion !== PRODUCTS_VERSION || !savedProducts || JSON.parse(savedProducts).length === 0) {
      const defaultProducts = getDefaultProducts();
      setProducts(defaultProducts);
      localStorage.setItem('skilmax_products', JSON.stringify(defaultProducts));
      localStorage.setItem('skilmax_products_version', PRODUCTS_VERSION);
    } else {
      setProducts(JSON.parse(savedProducts));
    }
  };

  // 37 ta mahsulot — narxlar DOLLAR ($) da
  const getDefaultProducts = () => {
    return [
      { id: 1,  name: "SkilMaxx Viper X1",        category: "sport",   price: 750,  colors: ["kulrang", "oq", "to'q yashil"],            colorImages: { "kulrang": "a1.1.jpg", "oq": "a1.2.jpg", "to'q yashil": "a1.3.jpg" },                          stock: 12, badge: "TOP SOTUV",  rating: 4.8, specs: { engine: "250cc",  speed: "120 km/h", weight: "145 kg", fuel: "Benzin" }, description: "Sport segmentning eng tez va eng chiroyli skuteri.", soldCount: 0 },
      { id: 2,  name: "SkilMaxx Nova E2",          category: "elektr",  price: 750,  colors: ["och yashil", "qora", "kulrang"],            colorImages: { "och yashil": "a2.1.jpg", "qora": "a2.2.jpg", "kulrang": "a2.3.jpg" },                          stock: 8,  badge: "ECO",        rating: 4.6, specs: { engine: "3000W", speed: "95 km/h",  weight: "120 kg", fuel: "Elektr" }, description: "Ekologik toza elektr skuteri.", soldCount: 0 },
      { id: 3,  name: "SkilMaxx Titan R3",         category: "offroad", price: 1100, colors: ["kulrang"],                                  colorImages: { "kulrang": "a3.1.jpg" },                                                                          stock: 5,  badge: "YANGI",      rating: 4.9, specs: { engine: "400cc",  speed: "130 km/h", weight: "175 kg", fuel: "Benzin" }, description: "Off-road monster.", soldCount: 0 },
      { id: 4,  name: "SkilMaxx Shadow X4",        category: "premium", price: 560,  colors: ["qora", "kulrang", "oq"],                   colorImages: { "qora": "a4.1.jpg", "kulrang": "a4.2.jpg", "oq": "a4.3.jpg" },                                   stock: 3,  badge: "PREMIUM",    rating: 5.0, specs: { engine: "500cc",  speed: "160 km/h", weight: "190 kg", fuel: "Benzin" }, description: "Premium sinf.", soldCount: 0 },
      { id: 5,  name: "SkilMaxx Stealth S5",       category: "sport",   price: 630,  colors: ["qora", "kulrang"],                         colorImages: { "qora": "a5.1.jpg", "kulrang": "a5.2.jpg" },                                                      stock: 7,  badge: null,         rating: 4.7, specs: { engine: "300cc",  speed: "140 km/h", weight: "155 kg", fuel: "Benzin" }, description: "Tungi shahar uchun.", soldCount: 0 },
      { id: 6,  name: "SkilMaxx Dark Rider D6",    category: "sport",   price: 680,  colors: ["qora", "kulrang"],                         colorImages: { "qora": "a6.1.jpg", "kulrang": "a6.2.jpg" },                                                      stock: 6,  badge: "HOT",        rating: 4.8, specs: { engine: "350cc",  speed: "150 km/h", weight: "162 kg", fuel: "Benzin" }, description: "Qorong'u yo'llarda yorqin.", soldCount: 0 },
      { id: 7,  name: "SkilMaxx Ghost G7",         category: "premium", price: 710,  colors: ["qora", "och kulrang", "oq"],               colorImages: { "qora": "a7.1.jpg", "och kulrang": "a7.2.jpg", "oq": "a7.3.jpg" },                              stock: 2,  badge: "EXCLUSIVE",  rating: 5.0, specs: { engine: "600cc",  speed: "180 km/h", weight: "200 kg", fuel: "Benzin" }, description: "Shaharning ruhi.", soldCount: 0 },
      { id: 8,  name: "SkilMaxx Blaze B8",         category: "shahar",  price: 680,  colors: ["qora", "oq", "kulrang"],                   colorImages: { "qora": "a8.1.jpg", "oq": "a8.2.jpg", "kulrang": "a8.3.jpg" },                                   stock: 15, badge: null,         rating: 4.4, specs: { engine: "150cc",  speed: "90 km/h",  weight: "110 kg", fuel: "Benzin" }, description: "Kundalik shahar sayohatlari.", soldCount: 0 },
      { id: 9,  name: "SkilMaxx Azure A9",         category: "elektr",  price: 550,  colors: ["ko'k", "qora", "kulrang", "och ko'k"],     colorImages: { "ko'k": "a9.1.jpg", "qora": "a9.2.jpg", "kulrang": "a9.3.jpg", "och ko'k": "a9.4.jpg" },        stock: 9,  badge: "ECO",        rating: 4.7, specs: { engine: "5000W", speed: "110 km/h", weight: "130 kg", fuel: "Elektr" }, description: "Ko'k rangning ramzi.", soldCount: 0 },
      { id: 10, name: "SkilMaxx Cobalt C10",       category: "elektr",  price: 730,  colors: ["ko'k", "kulrang", "och ko'k"],             colorImages: { "ko'k": "a10.1.jpg", "kulrang": "a10.2.jpg", "och ko'k": "a10.3.jpg" },                         stock: 11, badge: null,         rating: 4.6, specs: { engine: "4500W", speed: "105 km/h", weight: "125 kg", fuel: "Elektr" }, description: "Smart screen.", soldCount: 0 },
      { id: 11, name: "SkilMaxx Solo S11",         category: "mini",    price: 700,  colors: ["kulrang"],                                  colorImages: { "kulrang": "a11.1.jpg" },                                                                         stock: 20, badge: null,         rating: 4.2, specs: { engine: "50cc",   speed: "60 km/h",  weight: "75 kg",  fuel: "Benzin" }, description: "Yengil mini skuter.", soldCount: 0 },
      { id: 12, name: "SkilMaxx Leaf L12",         category: "elektr",  price: 600,  colors: ["och yashil"],                               colorImages: { "och yashil": "a12.1.jpg" },                                                                      stock: 14, badge: "ECO",        rating: 4.3, specs: { engine: "2000W", speed: "75 km/h",  weight: "95 kg",  fuel: "Elektr" }, description: "Tabiat do'sti.", soldCount: 0 },
      { id: 13, name: "SkilMaxx Violet V13",       category: "premium", price: 1130, colors: ["oq", "binafsha", "ko'k"],                  colorImages: { "oq": "a13.1.jpg", "binafsha": "a13.2.jpg", "ko'k": "a13.3.jpg" },                              stock: 4,  badge: "EXCLUSIVE",  rating: 4.9, specs: { engine: "450cc",  speed: "155 km/h", weight: "180 kg", fuel: "Benzin" }, description: "Binafsha tunda porlaydi.", soldCount: 0 },
      { id: 14, name: "SkilMaxx Terra T14",        category: "offroad", price: 950,  colors: ["kulrang", "yashil", "qora"],               colorImages: { "kulrang": "a14.1.jpg", "yashil": "a14.2.jpg", "qora": "a14.3.jpg" },                            stock: 6,  badge: null,         rating: 4.8, specs: { engine: "450cc",  speed: "125 km/h", weight: "185 kg", fuel: "Benzin" }, description: "Yer unsuri.", soldCount: 0 },
      { id: 15, name: "SkilMaxx Phantom P15",      category: "sport",   price: 1130, colors: ["qora"],                                    colorImages: { "qora": "a15.1.jpg" },                                                                            stock: 5,  badge: "BESTSELLER", rating: 4.9, specs: { engine: "380cc",  speed: "155 km/h", weight: "165 kg", fuel: "Benzin" }, description: "Fantom kabi sokin.", soldCount: 0 },
      { id: 16, name: "SkilMaxx Dusk D16",         category: "shahar",  price: 680,  colors: ["kulrang", "oq", "qora"],                   colorImages: { "kulrang": "a16.1.jpg", "oq": "a16.2.jpg", "qora": "a16.3.jpg" },                               stock: 10, badge: null,         rating: 4.5, specs: { engine: "175cc",  speed: "100 km/h", weight: "118 kg", fuel: "Benzin" }, description: "Shom paytida shahar ko'chalari.", soldCount: 0 },
      { id: 17, name: "SkilMaxx Raven R17",        category: "sport",   price: 970,  colors: ["qora", "kulrang"],                         colorImages: { "qora": "a17.1.jpg", "kulrang": "a17.2.jpg" },                                                    stock: 8,  badge: null,         rating: 4.7, specs: { engine: "320cc",  speed: "145 km/h", weight: "158 kg", fuel: "Benzin" }, description: "Qarg'a kabi aqlli.", soldCount: 0 },
      { id: 18, name: "SkilMaxx Onyx O18",         category: "premium", price: 1250, colors: ["kulrang", "qora"],                         colorImages: { "kulrang": "a18.1.jpg", "qora": "a18.2.jpg" },                                                    stock: 3,  badge: "PREMIUM",    rating: 4.9, specs: { engine: "520cc",  speed: "165 km/h", weight: "195 kg", fuel: "Benzin" }, description: "Oniks toshi kabi qimmatbaho.", soldCount: 0 },
      { id: 19, name: "SkilMaxx Eclipse E19",      category: "sport",   price: 1900, colors: ["qora", "oq"],                              colorImages: { "qora": "a19.1.jpg", "oq": "a19.4.jpg" },                                                         stock: 7,  badge: "HOT",        rating: 4.8, specs: { engine: "360cc",  speed: "152 km/h", weight: "168 kg", fuel: "Benzin" }, description: "Quyosh tutilishi.", soldCount: 0 },
      { id: 20, name: "SkilMaxx Obsidian X20",     category: "premium", price: 1700, colors: ["qora", "oq"],                              colorImages: { "qora": "a20.1.jpg", "oq": "a20.5.jpg" },                                                         stock: 2,  badge: "EXCLUSIVE",  rating: 5.0, specs: { engine: "650cc",  speed: "190 km/h", weight: "210 kg", fuel: "Benzin" }, description: "Obsidian - vulqon shishesi.", soldCount: 0 },
      { id: 21, name: "SkilMaxx Noir N21",         category: "sport",   price: 920,  colors: ["qora"],                                    colorImages: { "qora": "a21.1.jpg" },                                                                            stock: 9,  badge: null,         rating: 4.6, specs: { engine: "270cc",  speed: "135 km/h", weight: "150 kg", fuel: "Benzin" }, description: "Frantsuz elegantligi.", soldCount: 0 },
      { id: 22, name: "SkilMaxx Vanta V22",        category: "sport",   price: 950,  colors: ["qora"],                                    colorImages: { "qora": "a22.1.jpg" },                                                                            stock: 8,  badge: null,         rating: 4.7, specs: { engine: "290cc",  speed: "138 km/h", weight: "153 kg", fuel: "Benzin" }, description: "Eng sirli skuter.", soldCount: 0 },
      { id: 23, name: "SkilMaxx Pearl P23",        category: "premium", price: 1550, colors: ["oq"],                                      colorImages: { "oq": "a23.1.jpg" },                                                                              stock: 4,  badge: "PREMIUM",    rating: 4.9, specs: { engine: "480cc",  speed: "158 km/h", weight: "185 kg", fuel: "Benzin" }, description: "Marvarid oq.", soldCount: 0 },
      { id: 24, name: "SkilMaxx Midnight M24",     category: "sport",   price: 1700, colors: ["qora"],                                    colorImages: { "qora": "a24.1.jpg" },                                                                            stock: 6,  badge: null,         rating: 4.7, specs: { engine: "310cc",  speed: "142 km/h", weight: "157 kg", fuel: "Benzin" }, description: "Yarim tunning siri.", soldCount: 0 },
      { id: 25, name: "SkilMaxx Ace A25",          category: "sport",   price: 0,    colors: ["qora"],                                    colorImages: { "qora": "a25.1.jpg" },                                                                            stock: 13, badge: "TOP SOTUV",  rating: 4.5, specs: { engine: "230cc",  speed: "118 km/h", weight: "140 kg", fuel: "Benzin" }, description: "Arzon narxda premium.", soldCount: 0 },
      { id: 26, name: "SkilMaxx Strike S26",       category: "sport",   price: 550,  colors: ["qora"],                                    colorImages: { "qora": "a26.1.jpg" },                                                                            stock: 10, badge: null,         rating: 4.6, specs: { engine: "255cc",  speed: "125 km/h", weight: "148 kg", fuel: "Benzin" }, description: "Mushtdek zarba.", soldCount: 0 },
      { id: 27, name: "SkilMaxx Snow S27",         category: "shahar",  price: 0,    colors: ["oq"],                                      colorImages: { "oq": "a27.1.jpg" },                                                                              stock: 11, badge: null,         rating: 4.5, specs: { engine: "200cc",  speed: "105 km/h", weight: "125 kg", fuel: "Benzin" }, description: "Qor kabi toza.", soldCount: 0 },
      { id: 28, name: "SkilMaxx Forest F28",       category: "offroad", price: 1160, colors: ["yashil", "qora", "och kulrang"],           colorImages: { "yashil": "a28.1.jpg", "qora": "a28.2.jpg", "och kulrang": "a28.3.jpg" },                        stock: 5,  badge: "YANGI",      rating: 4.8, specs: { engine: "420cc",  speed: "118 km/h", weight: "180 kg", fuel: "Benzin" }, description: "O'rmon fotihi.", soldCount: 0 },
      { id: 29, name: "SkilMaxx Jungle J29",       category: "offroad", price: 450,  colors: ["to'q yashil", "qora", "kulrang", "binafsha"], colorImages: { "to'q yashil": "a29.1.jpg", "qora": "a29.2.jpg", "kulrang": "a29.3.jpg", "binafsha": "a29.4.jpg" }, stock: 4, badge: "HOT", rating: 4.9, specs: { engine: "460cc", speed: "122 km/h", weight: "183 kg", fuel: "Benzin" }, description: "Jungle master.", soldCount: 0 },
      { id: 30, name: "SkilMaxx Cosmos C30",       category: "premium", price: 480,  colors: ["kulrang", "qora", "binafsha"],             colorImages: { "kulrang": "a30.1.jpg", "qora": "a30.2.jpg", "binafsha": "a30.3.jpg" },                          stock: 3,  badge: "EXCLUSIVE",  rating: 4.9, specs: { engine: "540cc",  speed: "170 km/h", weight: "198 kg", fuel: "Benzin" }, description: "Koinot ilhomi.", soldCount: 0 },
      { id: 31, name: "SkilMaxx Galaxy G31",       category: "premium", price: 480,  colors: ["qora", "kulrang", "binafsha"],             colorImages: { "qora": "a31.1.jpg", "kulrang": "a31.2.jpg", "binafsha": "a31.3.jpg" },                          stock: 2,  badge: "PREMIUM",    rating: 5.0, specs: { engine: "580cc",  speed: "175 km/h", weight: "202 kg", fuel: "Benzin" }, description: "Galaktika sayohati.", soldCount: 0 },
      { id: 32, name: "SkilMaxx Storm S32",        category: "sport",   price: 590,  colors: ["qora", "kulrang", "oq"],                   colorImages: { "qora": "a32.1.jpg", "kulrang": "a32.2.jpg", "oq": "a32.3.jpg" },                               stock: 8,  badge: null,         rating: 4.7, specs: { engine: "335cc",  speed: "148 km/h", weight: "160 kg", fuel: "Benzin" }, description: "Bo'ron kabi kuchli.", soldCount: 0 },
      { id: 33, name: "SkilMaxx Orca O33",         category: "shahar",  price: 590,  colors: ["qora", "oq", "kulrang"],                   colorImages: { "qora": "a33.1.jpg", "oq": "a33.2.jpg", "kulrang": "a33.3.jpg" },                               stock: 12, badge: null,         rating: 4.5, specs: { engine: "185cc",  speed: "98 km/h",  weight: "115 kg", fuel: "Benzin" }, description: "Orka kabi chaqqon.", soldCount: 0 },
      { id: 34, name: "SkilMaxx Blaze Orange B34", category: "sport",   price: 550,  colors: ["apelsin", "qora"],                         colorImages: { "apelsin": "a34.1.jpg", "qora": "a34.2.jpg" },                                                    stock: 9,  badge: "HOT",        rating: 4.6, specs: { engine: "265cc",  speed: "130 km/h", weight: "152 kg", fuel: "Benzin" }, description: "Olov rangi.", soldCount: 0 },
      { id: 35, name: "SkilMaxx Amethyst A35",     category: "premium", price: 390,  colors: ["binafsha"],                                colorImages: { "binafsha": "a35.1.jpg" },                                                                        stock: 5,  badge: "EXCLUSIVE",  rating: 4.8, specs: { engine: "500cc",  speed: "162 km/h", weight: "192 kg", fuel: "Benzin" }, description: "Ametist toshi ilhomi.", soldCount: 0 },
      { id: 36, name: "SkilMaxx Classic C36",      category: "shahar",  price: 630,  colors: ["kulrang"],                                  colorImages: { "kulrang": "a36.1.jpg" },                                                                         stock: 18, badge: null,         rating: 4.3, specs: { engine: "125cc",  speed: "80 km/h",  weight: "98 kg",  fuel: "Benzin" }, description: "Klassik dizayn.", soldCount: 0 },
      { id: 37, name: "SkilMaxx Titan Dark T37",   category: "offroad", price: 630,  colors: ["kulrang", "qora"],                         colorImages: { "kulrang": "a37.1.jpg", "qora": "a37.2.jpg" },                                                    stock: 6,  badge: "YANGI",      rating: 4.8, specs: { engine: "430cc",  speed: "120 km/h", weight: "178 kg", fuel: "Benzin" }, description: "Titan kuchi.", soldCount: 0 }
    ];
  };

  useEffect(() => {
    loadProducts();
    const handleStorageChange = () => { loadProducts(); };
    const handleProductsUpdated = () => { loadProducts(); };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('productsUpdated', handleProductsUpdated);
    setTimeout(() => setVisible(true), 100);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('productsUpdated', handleProductsUpdated);
    };
  }, []);

  const filtered = products
    .filter(p => category === "all" || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "price_asc") return a.price - b.price;
      if (sort === "price_desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Inter', -apple-system, sans-serif", background: "linear-gradient(135deg,#0a0a0a 0%,#0f0f0f 30%,#141414 60%,#0a0a0a 100%)", position: "relative" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 20% 30%, rgba(255,68,68,0.08) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(0,102,204,0.06) 0%, transparent 40%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg,rgba(255,68,68,0.02) 0px,rgba(255,68,68,0.02) 1px,transparent 1px,transparent 30px)" }} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", padding: "70px 24px 50px", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(-20px)", transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
          <div style={{ marginBottom: 12 }}>
            <span style={{ background: "linear-gradient(90deg,rgba(255,68,68,0.15),rgba(255,68,68,0.05))", border: "1px solid rgba(255,68,68,0.2)", borderRadius: 20, padding: "6px 18px", color: "#ff4444", fontSize: 11, fontWeight: 700, letterSpacing: 3 }}>PREMIUM SKUTER BRENDI</span>
          </div>
          <h1 style={{ fontSize: "clamp(42px,7vw,90px)", fontWeight: 900, background: "linear-gradient(135deg,#fff 0%,#aaa 40%,#ff4444 70%,#cc0000 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 12 }}>SKILMAXX</h1>
          <p style={{ color: "#666", fontSize: 16 }}>{products.length} ta premium skuter — sport, elektr, shahar, off-road</p>
        </div>

        <div style={{ padding: "0 24px 20px", overflowX: "auto" }}>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", minWidth: "max-content" }}>
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setCategory(cat.id)} style={{ padding: "10px 22px", borderRadius: 50, background: category === cat.id ? `linear-gradient(90deg,${cat.color},${cat.color}cc)` : "rgba(255,255,255,0.04)", border: `1px solid ${category === cat.id ? cat.color : "rgba(255,255,255,0.07)"}`, color: category === cat.id ? "#fff" : "#888", cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <span>{cat.icon}</span> {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "0 24px 32px", display: "flex", gap: 15, maxWidth: 900, margin: "0 auto", flexWrap: "wrap" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#666" }}>🔍</span>
            <input type="text" placeholder="Skuter qidirish..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", padding: "12px 16px 12px 42px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, color: "#fff", fontSize: 14 }} />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ padding: "12px 20px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, color: "#aaa", cursor: "pointer" }}>
            <option value="default">📊 Standart</option>
            <option value="price_asc">💰 Narx: Arzon → Qimmat</option>
            <option value="price_desc">💰 Narx: Qimmat → Arzon</option>
            <option value="rating">⭐ Reyting bo'yicha</option>
          </select>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 24, padding: "0 24px 80px", maxWidth: 1400, margin: "0 auto" }}>
          {filtered.map((p, i) => (
            <div key={p.id} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.03}s` }}>
              <ProductCard product={p} onOpen={setSelected} />
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 80, color: "#666" }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
              <p style={{ fontSize: 18 }}>Hech narsa topilmadi</p>
            </div>
          )}
        </div>

        <div style={{ textAlign: "center", padding: "24px", borderTop: "1px solid rgba(255,255,255,0.04)", color: "#444", fontSize: 12 }}>
          © 2025 <span style={{ color: "#ff4444", fontWeight: 700 }}>SKILMAXX</span> — Barcha huquqlar himoyalangan
        </div>
      </div>

      {selected && <DetailModal product={selected} onClose={() => setSelected(null)} />}

      <style>{`
        @keyframes fadeOut {
          0% { opacity: 1; }
          70% { opacity: 1; }
          100% { opacity: 0; visibility: hidden; }
        }
      `}</style>
    </div>
  );
}