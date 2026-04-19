import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 129.99, category: "Electronics", rating: 4.8, reviews: 2341, stock: 12, img: "🎧", badge: "Bestseller" },
  { id: 2, name: "Minimalist Watch", price: 249.00, category: "Accessories", rating: 4.6, reviews: 876, stock: 5, img: "⌚", badge: "New" },
  { id: 3, name: "Running Shoes", price: 89.95, category: "Footwear", rating: 4.7, reviews: 5120, stock: 30, img: "👟", badge: null },
  { id: 4, name: "Leather Backpack", price: 174.50, category: "Bags", rating: 4.5, reviews: 1230, stock: 8, img: "🎒", badge: "Sale" },
  { id: 5, name: "Sunglasses", price: 59.00, category: "Accessories", rating: 4.3, reviews: 441, stock: 20, img: "🕶️", badge: null },
  { id: 6, name: "Smart Speaker", price: 99.00, category: "Electronics", rating: 4.9, reviews: 3800, stock: 0, img: "🔊", badge: "Trending" },
  { id: 7, name: "Yoga Mat", price: 45.00, category: "Sports", rating: 4.4, reviews: 990, stock: 25, img: "🧘", badge: null },
  { id: 8, name: "Coffee Grinder", price: 67.00, category: "Kitchen", rating: 4.6, reviews: 654, stock: 14, img: "☕", badge: "New" },
];

const ORDERS = [
  { id: "ORD-7821", date: "Apr 12, 2026", status: "Delivered", total: 219.94, items: 2 },
  { id: "ORD-7654", date: "Apr 03, 2026", status: "Shipped", total: 89.95, items: 1 },
  { id: "ORD-7401", date: "Mar 22, 2026", status: "Processing", total: 348.50, items: 3 },
  { id: "ORD-7100", date: "Mar 10, 2026", status: "Delivered", total: 59.00, items: 1 },
];

const STATUS_STYLE = {
  Delivered: { bg: "#e6f4ea", color: "#2d7a3c" },
  Shipped:   { bg: "#e8f0fe", color: "#1a56cc" },
  Processing:{ bg: "#fef7e0", color: "#8a6800" },
};

const CATEGORIES = ["All", "Electronics", "Accessories", "Footwear", "Bags", "Sports", "Kitchen"];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #f7f4ef; color: #1a1714; }
  ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-thumb { background: #d0c9be; border-radius: 10px; }

  .app { display: flex; height: 100vh; overflow: hidden; }
  .sidebar { width: 220px; min-width: 220px; background: #1a1714; display: flex; flex-direction: column; padding: 0; transition: width .3s; }
  .sidebar-logo { padding: 28px 24px 20px; border-bottom: 1px solid #2e2b28; }
  .logo-text { font-family: 'DM Serif Display', serif; font-size: 22px; color: #f7f4ef; letter-spacing: -0.5px; }
  .logo-sub { font-size: 10px; color: #7a7168; letter-spacing: 3px; text-transform: uppercase; margin-top: 2px; }
  .nav { flex: 1; padding: 16px 12px; display: flex; flex-direction: column; gap: 2px; }
  .nav-item { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; cursor: pointer; color: #9c9389; font-size: 14px; font-weight: 400; transition: all .18s; }
  .nav-item:hover { background: #2e2b28; color: #f7f4ef; }
  .nav-item.active { background: #c8a96e; color: #1a1714; font-weight: 500; }
  .nav-icon { font-size: 16px; width: 20px; text-align: center; }
  .nav-badge { margin-left: auto; background: #c8a96e; color: #1a1714; font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 20px; }
  .nav-item.active .nav-badge { background: #1a1714; color: #c8a96e; }
  .sidebar-footer { padding: 16px 12px; border-top: 1px solid #2e2b28; }
  .user-chip { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 10px; cursor: pointer; }
  .user-chip:hover { background: #2e2b28; }
  .avatar { width: 32px; height: 32px; border-radius: 50%; background: #c8a96e; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; color: #1a1714; flex-shrink: 0; }
  .avatar-lg { width: 72px; height: 72px; border-radius: 50%; background: #c8a96e; display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 600; color: #1a1714; }
  .user-name { font-size: 13px; color: #d8d0c5; font-weight: 500; }
  .user-role { font-size: 11px; color: #7a7168; }

  .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .topbar { background: #fff; border-bottom: 1px solid #ece8e1; padding: 0 32px; height: 60px; display: flex; align-items: center; gap: 16px; }
  .page-title { font-family: 'DM Serif Display', serif; font-size: 22px; color: #1a1714; flex: 1; }
  .search-box { display: flex; align-items: center; gap: 8px; background: #f7f4ef; border: 1.5px solid #ece8e1; border-radius: 10px; padding: 8px 14px; width: 260px; }
  .search-box input { background: none; border: none; outline: none; font-size: 13px; font-family: 'DM Sans', sans-serif; color: #1a1714; width: 100%; }
  .search-icon { color: #9c9389; font-size: 14px; }
  .topbar-btn { width: 36px; height: 36px; border-radius: 10px; background: #f7f4ef; border: 1.5px solid #ece8e1; display: flex; align-items: center; justify-content: center; cursor: pointer; font-size: 15px; position: relative; transition: background .15s; }
  .topbar-btn:hover { background: #ece8e1; }
  .notif-dot { position: absolute; top: 6px; right: 6px; width: 7px; height: 7px; border-radius: 50%; background: #c8a96e; border: 1.5px solid #fff; }

  .content { flex: 1; overflow-y: auto; padding: 28px 32px; }

  /* Dashboard */
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
  .stat-card { background: #fff; border-radius: 14px; padding: 20px 22px; border: 1.5px solid #ece8e1; }
  .stat-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #9c9389; margin-bottom: 8px; }
  .stat-value { font-size: 28px; font-family: 'DM Serif Display', serif; color: #1a1714; }
  .stat-change { font-size: 12px; margin-top: 6px; }
  .up { color: #2d7a3c; } .down { color: #c0392b; }
  .dash-grid { display: grid; grid-template-columns: 1fr 320px; gap: 20px; }
  .card { background: #fff; border-radius: 14px; border: 1.5px solid #ece8e1; overflow: hidden; }
  .card-head { padding: 18px 22px 12px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f2ede6; }
  .card-title { font-size: 15px; font-weight: 600; color: #1a1714; }
  .card-link { font-size: 12px; color: #c8a96e; cursor: pointer; font-weight: 500; }
  .order-row { display: flex; align-items: center; padding: 12px 22px; gap: 14px; border-bottom: 1px solid #f7f4ef; font-size: 13px; }
  .order-row:last-child { border-bottom: none; }
  .order-id { font-weight: 600; color: #1a1714; width: 90px; }
  .order-date { color: #9c9389; flex: 1; }
  .status-pill { padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
  .order-amt { font-weight: 600; margin-left: auto; }
  .cat-list { padding: 10px 22px; }
  .cat-row { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid #f7f4ef; }
  .cat-row:last-child { border-bottom: none; }
  .cat-icon { width: 36px; height: 36px; border-radius: 10px; background: #f7f4ef; display: flex; align-items: center; justify-content: center; font-size: 18px; }
  .cat-name { font-size: 13px; font-weight: 500; flex: 1; }
  .cat-bar-wrap { width: 100px; height: 6px; background: #f0ece5; border-radius: 10px; overflow: hidden; }
  .cat-bar { height: 100%; background: #c8a96e; border-radius: 10px; }
  .cat-pct { font-size: 12px; color: #9c9389; width: 32px; text-align: right; }

  /* Products */
  .filter-bar { display: flex; align-items: center; gap: 10px; margin-bottom: 24px; flex-wrap: wrap; }
  .filter-chip { padding: 7px 16px; border-radius: 20px; border: 1.5px solid #ece8e1; background: #fff; font-size: 13px; cursor: pointer; transition: all .15s; font-family: 'DM Sans', sans-serif; color: #5a5248; }
  .filter-chip:hover { border-color: #c8a96e; color: #1a1714; }
  .filter-chip.active { background: #c8a96e; border-color: #c8a96e; color: #1a1714; font-weight: 600; }
  .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 18px; }
  .product-card { background: #fff; border-radius: 16px; border: 1.5px solid #ece8e1; overflow: hidden; transition: transform .2s, box-shadow .2s; cursor: pointer; }
  .product-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,.08); }
  .product-img { height: 130px; display: flex; align-items: center; justify-content: center; font-size: 52px; background: #f7f4ef; position: relative; }
  .product-badge { position: absolute; top: 10px; left: 10px; padding: 3px 9px; border-radius: 6px; font-size: 10px; font-weight: 700; letter-spacing: .5px; }
  .badge-bestseller { background: #c8a96e; color: #1a1714; }
  .badge-new { background: #1a1714; color: #f7f4ef; }
  .badge-sale { background: #e74c3c; color: #fff; }
  .badge-trending { background: #6c5ce7; color: #fff; }
  .product-info { padding: 14px 16px; }
  .product-name { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
  .product-cat { font-size: 11px; color: #9c9389; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
  .product-row { display: flex; align-items: center; justify-content: space-between; }
  .product-price { font-family: 'DM Serif Display', serif; font-size: 18px; color: #1a1714; }
  .stars { font-size: 11px; color: #c8a96e; }
  .add-btn { width: 32px; height: 32px; border-radius: 50%; background: #1a1714; border: none; color: #fff; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background .15s; }
  .add-btn:hover { background: #c8a96e; color: #1a1714; }
  .add-btn:disabled { background: #ece8e1; color: #bbb; cursor: not-allowed; }
  .out-of-stock { font-size: 11px; color: #c0392b; font-weight: 600; margin-top: 4px; }

  /* Cart */
  .cart-layout { display: grid; grid-template-columns: 1fr 300px; gap: 24px; }
  .cart-item { background: #fff; border-radius: 14px; border: 1.5px solid #ece8e1; padding: 18px 20px; display: flex; gap: 16px; align-items: center; margin-bottom: 12px; }
  .cart-emoji { font-size: 40px; width: 68px; height: 68px; background: #f7f4ef; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .cart-name { font-size: 15px; font-weight: 600; margin-bottom: 4px; }
  .cart-cat { font-size: 12px; color: #9c9389; margin-bottom: 10px; }
  .qty-ctrl { display: flex; align-items: center; gap: 10px; }
  .qty-btn { width: 28px; height: 28px; border-radius: 8px; border: 1.5px solid #ece8e1; background: #fff; cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; }
  .qty-btn:hover { background: #f7f4ef; }
  .qty-num { font-weight: 600; font-size: 14px; min-width: 24px; text-align: center; }
  .cart-price-col { margin-left: auto; text-align: right; }
  .cart-item-price { font-family: 'DM Serif Display', serif; font-size: 20px; }
  .remove-btn { font-size: 12px; color: #c0392b; cursor: pointer; margin-top: 6px; border: none; background: none; font-family: 'DM Sans', sans-serif; }
  .summary-card { background: #fff; border-radius: 14px; border: 1.5px solid #ece8e1; padding: 22px; height: fit-content; position: sticky; top: 0; }
  .sum-row { display: flex; justify-content: space-between; font-size: 13px; color: #5a5248; margin-bottom: 10px; }
  .sum-total { display: flex; justify-content: space-between; font-size: 18px; font-weight: 700; border-top: 1.5px solid #ece8e1; padding-top: 14px; margin-top: 4px; }
  .checkout-btn { width: 100%; margin-top: 16px; padding: 14px; border-radius: 12px; background: #1a1714; color: #f7f4ef; font-size: 15px; font-weight: 600; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: background .15s; }
  .checkout-btn:hover { background: #c8a96e; color: #1a1714; }
  .empty-cart { text-align: center; padding: 80px 20px; color: #9c9389; }
  .empty-icon { font-size: 64px; margin-bottom: 16px; }
  .empty-text { font-size: 18px; font-family: 'DM Serif Display', serif; margin-bottom: 8px; color: #1a1714; }

  /* Orders */
  .orders-table { background: #fff; border-radius: 14px; border: 1.5px solid #ece8e1; overflow: hidden; }
  .tbl-head { display: grid; grid-template-columns: 120px 1fr 1fr 100px 110px; padding: 14px 22px; background: #f7f4ef; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: #9c9389; border-bottom: 1px solid #ece8e1; }
  .tbl-row { display: grid; grid-template-columns: 120px 1fr 1fr 100px 110px; padding: 16px 22px; border-bottom: 1px solid #f7f4ef; font-size: 13px; align-items: center; }
  .tbl-row:last-child { border-bottom: none; }
  .tbl-row:hover { background: #fdf9f4; }
  .order-num { font-weight: 700; color: #1a1714; font-size: 13px; }
  .view-btn { padding: 6px 14px; border-radius: 8px; border: 1.5px solid #1a1714; background: none; font-size: 12px; font-family: 'DM Sans', sans-serif; cursor: pointer; font-weight: 500; transition: all .15s; }
  .view-btn:hover { background: #1a1714; color: #fff; }

  /* Profile */
  .profile-grid { display: grid; grid-template-columns: 280px 1fr; gap: 24px; }
  .profile-card { background: #fff; border-radius: 14px; border: 1.5px solid #ece8e1; padding: 28px 22px; text-align: center; height: fit-content; }
  .profile-name { font-family: 'DM Serif Display', serif; font-size: 22px; margin-top: 16px; }
  .profile-email { font-size: 13px; color: #9c9389; margin-top: 4px; margin-bottom: 20px; }
  .profile-stat { padding: 12px 0; border-top: 1px solid #f2ede6; display: flex; justify-content: space-between; font-size: 13px; }
  .profile-stat-val { font-weight: 700; color: #1a1714; }
  .form-section { background: #fff; border-radius: 14px; border: 1.5px solid #ece8e1; padding: 24px; margin-bottom: 18px; }
  .form-title { font-size: 16px; font-weight: 600; margin-bottom: 20px; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-label { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #9c9389; }
  .form-input { padding: 10px 14px; border-radius: 10px; border: 1.5px solid #ece8e1; font-size: 14px; font-family: 'DM Sans', sans-serif; color: #1a1714; background: #f7f4ef; outline: none; transition: border .15s; }
  .form-input:focus { border-color: #c8a96e; background: #fff; }
  .save-btn { padding: 11px 24px; border-radius: 10px; background: #1a1714; color: #f7f4ef; font-size: 14px; font-weight: 600; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; margin-top: 16px; transition: background .15s; }
  .save-btn:hover { background: #c8a96e; color: #1a1714; }

  /* Login */
  .login-page { min-height: 100vh; display: flex; background: #f7f4ef; }
  .login-left { width: 52%; background: #1a1714; display: flex; flex-direction: column; justify-content: space-between; padding: 52px 56px; }
  .login-right { flex: 1; display: flex; align-items: center; justify-content: center; padding: 40px; }
  .login-brand { font-family: 'DM Serif Display', serif; font-size: 32px; color: #f7f4ef; }
  .login-brand span { color: #c8a96e; }
  .login-tagline { font-size: 13px; color: #7a7168; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px; }
  .login-hero { }
  .login-hero-text { font-family: 'DM Serif Display', serif; font-size: 48px; color: #f7f4ef; line-height: 1.15; }
  .login-hero-sub { font-size: 15px; color: #9c9389; margin-top: 16px; line-height: 1.6; max-width: 380px; }
  .login-features { display: flex; flex-direction: column; gap: 16px; margin-top: 40px; }
  .feature-row { display: flex; align-items: center; gap: 14px; }
  .feature-dot { width: 8px; height: 8px; border-radius: 50%; background: #c8a96e; flex-shrink: 0; }
  .feature-text { font-size: 14px; color: #d8d0c5; }
  .login-form-wrap { width: 100%; max-width: 400px; }
  .login-form-title { font-family: 'DM Serif Display', serif; font-size: 32px; color: #1a1714; margin-bottom: 8px; }
  .login-form-sub { font-size: 14px; color: #9c9389; margin-bottom: 32px; }
  .login-group { margin-bottom: 18px; }
  .login-label { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #5a5248; display: block; margin-bottom: 8px; }
  .login-input { width: 100%; padding: 13px 16px; border-radius: 12px; border: 1.5px solid #ece8e1; font-size: 15px; font-family: 'DM Sans', sans-serif; color: #1a1714; background: #fff; outline: none; transition: border .15s; }
  .login-input:focus { border-color: #c8a96e; }
  .login-btn { width: 100%; padding: 14px; border-radius: 12px; background: #1a1714; color: #f7f4ef; font-size: 15px; font-weight: 600; border: none; cursor: pointer; font-family: 'DM Sans', sans-serif; margin-top: 8px; transition: background .15s; }
  .login-btn:hover { background: #c8a96e; color: #1a1714; }
  .forgot { text-align: right; font-size: 12px; color: #c8a96e; cursor: pointer; margin-top: 6px; font-weight: 500; }
  .login-divider { display: flex; align-items: center; gap: 12px; margin: 22px 0; color: #9c9389; font-size: 12px; }
  .divider-line { flex: 1; height: 1px; background: #ece8e1; }
  .demo-hint { text-align: center; font-size: 12px; color: #9c9389; margin-top: 24px; background: #f7f4ef; padding: 12px; border-radius: 10px; border: 1px dashed #d8d0c5; }

  .toast { position: fixed; bottom: 24px; right: 24px; background: #1a1714; color: #f7f4ef; padding: 12px 20px; border-radius: 12px; font-size: 13px; font-weight: 500; z-index: 999; box-shadow: 0 4px 20px rgba(0,0,0,.2); animation: slide-in .25s ease; }
  @keyframes slide-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
`;

export default function App() {
  const [page, setPage] = useState("login");
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [profile, setProfile] = useState({ first: "Alex", last: "Morgan", email: "alex.morgan@email.com", phone: "+91 98765 43210", address: "12 Marina Bay, Chennai" });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to cart`);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const filteredProducts = PRODUCTS.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (search === "" || p.name.toLowerCase().includes(search.toLowerCase()))
  );

  const handleLogin = (e) => {
    e.preventDefault();
    setPage("dashboard");
  };

  const navItems = [
    { key: "dashboard", icon: "▦", label: "Dashboard" },
    { key: "products", icon: "◫", label: "Products" },
    { key: "cart", icon: "⊞", label: "Cart", badge: cartCount },
    { key: "orders", icon: "≡", label: "Orders" },
    { key: "profile", icon: "◯", label: "Profile" },
  ];

  if (page === "login") {
    return (
      <>
        <style>{styles}</style>
        <div className="login-page">
          <div className="login-left">
            <div>
              <div className="login-brand">Mar<span>ket</span></div>
              <div className="login-tagline">Premium Shopping Experience</div>
            </div>
            <div className="login-hero">
              <div className="login-hero-text">Shop the world's finest brands, delivered to you.</div>
              <div className="login-hero-sub">Discover thousands of curated products from top sellers with fast delivery and hassle-free returns.</div>
              <div className="login-features">
                {["Free shipping on orders over ₹999", "30-day easy returns", "Exclusive member discounts", "24/7 customer support"].map(f => (
                  <div className="feature-row" key={f}>
                    <div className="feature-dot" />
                    <span className="feature-text">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ fontSize: 11, color: "#5a5248" }}>© 2026 Market Inc. All rights reserved.</div>
          </div>
          <div className="login-right">
            <div className="login-form-wrap">
              <div className="login-form-title">Welcome back</div>
              <div className="login-form-sub">Sign in to your account to continue shopping</div>
              <form onSubmit={handleLogin}>
                <div className="login-group">
                  <label className="login-label">Email address</label>
                  <input className="login-input" type="email" placeholder="you@email.com" value={loginData.email}
                    onChange={e => setLoginData(p => ({ ...p, email: e.target.value }))} />
                </div>
                <div className="login-group">
                  <label className="login-label">Password</label>
                  <input className="login-input" type="password" placeholder="••••••••" value={loginData.password}
                    onChange={e => setLoginData(p => ({ ...p, password: e.target.value }))} />
                  <div className="forgot">Forgot password?</div>
                </div>
                <button className="login-btn" type="submit">Sign in →</button>
              </form>
              <div className="demo-hint">Demo: enter any email & password to explore the app</div>
              <div className="login-divider"><div className="divider-line" /> or <div className="divider-line" /></div>
              <div style={{ textAlign: "center", fontSize: 13, color: "#9c9389" }}>
                Don't have an account? <span style={{ color: "#c8a96e", cursor: "pointer", fontWeight: 600 }}>Create one</span>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      {toast && <div className="toast">✓ &nbsp;{toast}</div>}
      <div className="app">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-text">Market</div>
            <div className="logo-sub">E-Commerce</div>
          </div>
          <div className="nav">
            {navItems.map(n => (
              <div key={n.key} className={`nav-item ${page === n.key ? "active" : ""}`} onClick={() => setPage(n.key)}>
                <span className="nav-icon">{n.icon}</span>
                {n.label}
                {n.badge > 0 && <span className="nav-badge">{n.badge}</span>}
              </div>
            ))}
          </div>
          <div className="sidebar-footer">
            <div className="user-chip" onClick={() => setPage("profile")}>
              <div className="avatar">{profile.first[0]}{profile.last[0]}</div>
              <div>
                <div className="user-name">{profile.first} {profile.last}</div>
                <div className="user-role">Member</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="main">
          <div className="topbar">
            <div className="page-title">
              {page === "dashboard" && "Dashboard"}
              {page === "products" && "Products"}
              {page === "cart" && "My Cart"}
              {page === "orders" && "My Orders"}
              {page === "profile" && "Profile"}
            </div>
            {page === "products" && (
              <div className="search-box">
                <span className="search-icon">⊘</span>
                <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
              </div>
            )}
            <div className="topbar-btn">
              🔔<div className="notif-dot" />
            </div>
            <div className="topbar-btn" onClick={() => { setCart([]); setPage("login"); }}>
              <span style={{ fontSize: 14 }}>⏻</span>
            </div>
          </div>

          <div className="content">
            {/* DASHBOARD */}
            {page === "dashboard" && (
              <>
                <div className="stats-grid">
                  {[
                    { label: "Total Revenue", value: "₹1,24,580", change: "+12.5% vs last month", up: true },
                    { label: "Total Orders", value: "2,841", change: "+8.3% vs last month", up: true },
                    { label: "Active Products", value: "384", change: "-2.1% vs last month", up: false },
                    { label: "Customers", value: "18,392", change: "+23.7% vs last month", up: true },
                  ].map(s => (
                    <div className="stat-card" key={s.label}>
                      <div className="stat-label">{s.label}</div>
                      <div className="stat-value">{s.value}</div>
                      <div className={`stat-change ${s.up ? "up" : "down"}`}>{s.up ? "↑" : "↓"} {s.change}</div>
                    </div>
                  ))}
                </div>
                <div className="dash-grid">
                  <div className="card">
                    <div className="card-head">
                      <span className="card-title">Recent Orders</span>
                      <span className="card-link" onClick={() => setPage("orders")}>View all →</span>
                    </div>
                    {ORDERS.map(o => (
                      <div className="order-row" key={o.id}>
                        <span className="order-id">{o.id}</span>
                        <span className="order-date">{o.date}</span>
                        <span className="status-pill" style={{ background: STATUS_STYLE[o.status].bg, color: STATUS_STYLE[o.status].color }}>{o.status}</span>
                        <span className="order-amt">₹{o.total.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="card">
                    <div className="card-head">
                      <span className="card-title">Top Categories</span>
                    </div>
                    <div className="cat-list">
                      {[
                        { name: "Electronics", icon: "📱", pct: 38 },
                        { name: "Accessories", icon: "⌚", pct: 26 },
                        { name: "Footwear", icon: "👟", pct: 18 },
                        { name: "Bags", icon: "🎒", pct: 12 },
                        { name: "Sports", icon: "🏃", pct: 6 },
                      ].map(c => (
                        <div className="cat-row" key={c.name}>
                          <div className="cat-icon">{c.icon}</div>
                          <span className="cat-name">{c.name}</span>
                          <div className="cat-bar-wrap"><div className="cat-bar" style={{ width: c.pct + "%" }} /></div>
                          <span className="cat-pct">{c.pct}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* PRODUCTS */}
            {page === "products" && (
              <>
                <div className="filter-bar">
                  {CATEGORIES.map(c => (
                    <button key={c} className={`filter-chip ${activeCategory === c ? "active" : ""}`} onClick={() => setActiveCategory(c)}>{c}</button>
                  ))}
                  <span style={{ marginLeft: "auto", fontSize: 13, color: "#9c9389" }}>{filteredProducts.length} products</span>
                </div>
                <div className="products-grid">
                  {filteredProducts.map(p => (
                    <div className="product-card" key={p.id}>
                      <div className="product-img">
                        {p.img}
                        {p.badge && <span className={`product-badge badge-${p.badge.toLowerCase()}`}>{p.badge}</span>}
                      </div>
                      <div className="product-info">
                        <div className="product-cat">{p.category}</div>
                        <div className="product-name">{p.name}</div>
                        <div className="stars">{"★".repeat(Math.round(p.rating))} <span style={{ color: "#9c9389" }}>({p.reviews.toLocaleString()})</span></div>
                        <div className="product-row" style={{ marginTop: 10 }}>
                          <div className="product-price">${p.price.toFixed(2)}</div>
                          <button className="add-btn" disabled={p.stock === 0} onClick={() => addToCart(p)}>+</button>
                        </div>
                        {p.stock === 0 && <div className="out-of-stock">Out of stock</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* CART */}
            {page === "cart" && (
              cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-icon">🛒</div>
                  <div className="empty-text">Your cart is empty</div>
                  <p style={{ fontSize: 14 }}>Add some products to get started</p>
                  <button className="save-btn" style={{ marginTop: 20 }} onClick={() => setPage("products")}>Browse Products</button>
                </div>
              ) : (
                <div className="cart-layout">
                  <div>
                    {cart.map(item => (
                      <div className="cart-item" key={item.id}>
                        <div className="cart-emoji">{item.img}</div>
                        <div style={{ flex: 1 }}>
                          <div className="cart-name">{item.name}</div>
                          <div className="cart-cat">{item.category}</div>
                          <div className="qty-ctrl">
                            <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                            <span className="qty-num">{item.qty}</span>
                            <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                          </div>
                        </div>
                        <div className="cart-price-col">
                          <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                          <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="summary-card">
                    <div className="card-title" style={{ marginBottom: 18 }}>Order Summary</div>
                    {cart.map(i => (
                      <div className="sum-row" key={i.id}>
                        <span>{i.name} × {i.qty}</span>
                        <span>${(i.price * i.qty).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="sum-row"><span>Shipping</span><span style={{ color: "#2d7a3c" }}>Free</span></div>
                    <div className="sum-row"><span>Tax (8%)</span><span>${(cartTotal * 0.08).toFixed(2)}</span></div>
                    <div className="sum-total">
                      <span>Total</span>
                      <span>${(cartTotal * 1.08).toFixed(2)}</span>
                    </div>
                    <button className="checkout-btn" onClick={() => { setCart([]); showToast("Order placed successfully!"); setPage("orders"); }}>
                      Checkout →
                    </button>
                  </div>
                </div>
              )
            )}

            {/* ORDERS */}
            {page === "orders" && (
              <div className="orders-table">
                <div className="tbl-head">
                  <span>Order ID</span>
                  <span>Date</span>
                  <span>Items</span>
                  <span>Total</span>
                  <span>Status</span>
                </div>
                {ORDERS.map(o => (
                  <div className="tbl-row" key={o.id}>
                    <span className="order-num">{o.id}</span>
                    <span style={{ color: "#5a5248" }}>{o.date}</span>
                    <span style={{ color: "#5a5248" }}>{o.items} item{o.items > 1 ? "s" : ""}</span>
                    <span style={{ fontWeight: 700 }}>₹{o.total.toFixed(2)}</span>
                    <div>
                      <span className="status-pill" style={{ background: STATUS_STYLE[o.status].bg, color: STATUS_STYLE[o.status].color }}>{o.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* PROFILE */}
            {page === "profile" && (
              <div className="profile-grid">
                <div>
                  <div className="profile-card">
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <div className="avatar-lg">{profile.first[0]}{profile.last[0]}</div>
                    </div>
                    <div className="profile-name">{profile.first} {profile.last}</div>
                    <div className="profile-email">{profile.email}</div>
                    {[
                      { label: "Total Orders", val: "4" },
                      { label: "Wishlist Items", val: "12" },
                      { label: "Reward Points", val: "2,840" },
                      { label: "Member Since", val: "Jan 2024" },
                    ].map(s => (
                      <div className="profile-stat" key={s.label}>
                        <span style={{ color: "#9c9389", fontSize: 13 }}>{s.label}</span>
                        <span className="profile-stat-val">{s.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="form-section">
                    <div className="form-title">Personal Information</div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input className="form-input" value={profile.first} onChange={e => setProfile(p => ({ ...p, first: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input className="form-input" value={profile.last} onChange={e => setProfile(p => ({ ...p, last: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input className="form-input" type="email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input className="form-input" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginTop: 16 }}>
                      <label className="form-label">Delivery Address</label>
                      <input className="form-input" value={profile.address} onChange={e => setProfile(p => ({ ...p, address: e.target.value }))} />
                    </div>
                    <button className="save-btn" onClick={() => showToast("Profile saved!")}>Save Changes</button>
                  </div>
                  <div className="form-section">
                    <div className="form-title">Security</div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label className="form-label">Current Password</label>
                        <input className="form-input" type="password" placeholder="••••••••" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">New Password</label>
                        <input className="form-input" type="password" placeholder="••••••••" />
                      </div>
                    </div>
                    <button className="save-btn" onClick={() => showToast("Password updated!")}>Update Password</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
