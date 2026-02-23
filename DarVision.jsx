import { useState, useEffect, useRef } from "react";

// ============================================================
// DESIGN TOKENS
// ============================================================
const colors = {
  terracotta: "#C65D3B",
  sand: "#E9C9A9",
  green: "#1F3D2B",
  cream: "#F8F3E8",
  darkTerracotta: "#A34A2C",
  lightSand: "#F5E8D4",
  darkGreen: "#152B1E",
  warmGray: "#8B7355",
};

// ============================================================
// ICONS
// ============================================================
const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const icons = {
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    cart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
    heart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>,
    chevronDown: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    package: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    globe: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    message: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    trending: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  };
  return icons[name] || null;
};

// ============================================================
// DATA
// ============================================================
const categories = [
  { id: 1, name: "Jewelry", ar: "مجوهرات", emoji: "💎", count: 1240 },
  { id: 2, name: "Pottery", ar: "فخار", emoji: "🏺", count: 856 },
  { id: 3, name: "Leather", ar: "جلد", emoji: "👜", count: 2130 },
  { id: 4, name: "Clothing", ar: "ملابس", emoji: "🧵", count: 3420 },
  { id: 5, name: "Woodwork", ar: "نجارة", emoji: "🪵", count: 670 },
  { id: 6, name: "Home Decor", ar: "ديكور", emoji: "🕌", count: 1890 },
  { id: 7, name: "Art", ar: "فن", emoji: "🎨", count: 945 },
  { id: 8, name: "Custom Gifts", ar: "هدايا", emoji: "🎁", count: 1560 },
];

const featuredProducts = [
  { id: 1, title: "Hand-Painted Zellige Bowl", seller: "Fatima Artisans", price: 320, currency: "MAD", rating: 4.9, reviews: 127, image: "🏺", category: "Pottery", badge: "Bestseller" },
  { id: 2, title: "Berber Silver Necklace", seller: "Atlas Jewelry", price: 580, currency: "MAD", rating: 4.8, reviews: 89, image: "💎", category: "Jewelry", badge: "Featured" },
  { id: 3, title: "Embroidered Kaftan Dress", seller: "Marrakech Threads", price: 1200, currency: "MAD", rating: 5.0, reviews: 43, image: "👗", category: "Clothing", badge: "New" },
  { id: 4, title: "Cedar Wood Carved Box", seller: "Fès Woodcraft", price: 450, currency: "MAD", rating: 4.7, reviews: 212, image: "🎁", category: "Woodwork", badge: "Bestseller" },
  { id: 5, title: "Hand-Tooled Leather Bag", seller: "Souk Leather Co.", price: 850, currency: "MAD", rating: 4.9, reviews: 156, image: "👜", category: "Leather", badge: "Featured" },
  { id: 6, title: "Tadelakt Wall Art Piece", seller: "Casa Arte", price: 1800, currency: "MAD", rating: 4.8, reviews: 34, image: "🎨", category: "Art", badge: "Premium" },
];

const steps = [
  { step: "01", title: "Browse", desc: "Discover thousands of authentic handmade Moroccan creations from verified artisans.", icon: "search" },
  { step: "02", title: "Order Securely", desc: "Pay with confidence. Funds held in escrow until you confirm delivery.", icon: "shield" },
  { step: "03", title: "Delivered to You", desc: "Your authentic piece arrives carefully packaged, wherever you are.", icon: "package" },
];

const stats = [
  { value: "12,400+", label: "Verified Artisans" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "50+", label: "Cities Covered" },
  { value: "MAD 2M+", label: "Paid to Sellers" },
];

// ============================================================
// COMPONENTS
// ============================================================

const Badge = ({ text, type = "default" }) => {
  const styles = {
    Bestseller: { bg: "#1F3D2B", color: "#E9C9A9" },
    Featured: { bg: "#C65D3B", color: "#F8F3E8" },
    New: { bg: "#E9C9A9", color: "#1F3D2B" },
    Premium: { bg: "#2C1810", color: "#E9C9A9" },
    default: { bg: "#E9C9A9", color: "#1F3D2B" },
  };
  const style = styles[text] || styles.default;
  return (
    <span style={{
      background: style.bg,
      color: style.color,
      fontSize: "10px",
      fontWeight: "700",
      letterSpacing: "1px",
      textTransform: "uppercase",
      padding: "3px 8px",
      borderRadius: "4px",
    }}>
      {text}
    </span>
  );
};

const StarRating = ({ rating, reviews }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
    <div style={{ display: "flex", gap: "1px" }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{ color: i <= Math.floor(rating) ? "#F59E0B" : "#D1C5B0", fontSize: "12px" }}>★</span>
      ))}
    </div>
    <span style={{ fontSize: "12px", color: colors.warmGray, fontWeight: "600" }}>{rating}</span>
    {reviews && <span style={{ fontSize: "12px", color: "#B8A898" }}>({reviews})</span>}
  </div>
);

const ProductCard = ({ product, wishlist, toggleWishlist }) => {
  const [hovered, setHovered] = useState(false);
  const isWished = wishlist.includes(product.id);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: hovered ? "0 20px 60px rgba(198,93,59,0.15)" : "0 4px 20px rgba(0,0,0,0.06)",
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        cursor: "pointer",
        position: "relative",
      }}
    >
      {/* Image Area */}
      <div style={{
        height: "220px",
        background: `linear-gradient(135deg, ${colors.cream} 0%, ${colors.lightSand} 100%)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "72px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 30% 30%, rgba(233,201,169,0.4) 0%, transparent 70%)",
        }}/>
        <span style={{ filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.15))", transition: "transform 0.3s", transform: hovered ? "scale(1.1) rotate(5deg)" : "scale(1)" }}>{product.image}</span>
        
        {/* Wishlist */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            transition: "all 0.2s",
            transform: isWished ? "scale(1.15)" : "scale(1)",
          }}
        >
          <Icon name="heart" size={16} color={isWished ? colors.terracotta : "#ccc"} />
        </button>

        {/* Badge */}
        <div style={{ position: "absolute", top: "12px", left: "12px" }}>
          <Badge text={product.badge} />
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "16px" }}>
        <p style={{ fontSize: "11px", color: colors.terracotta, fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "6px" }}>{product.category}</p>
        <h3 style={{ fontSize: "15px", fontWeight: "700", color: colors.green, marginBottom: "6px", lineHeight: "1.4" }}>{product.title}</h3>
        <p style={{ fontSize: "12px", color: colors.warmGray, marginBottom: "10px" }}>by {product.seller}</p>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "12px" }}>
          <div>
            <span style={{ fontSize: "20px", fontWeight: "800", color: colors.terracotta }}>{product.price}</span>
            <span style={{ fontSize: "13px", color: colors.warmGray, marginLeft: "3px" }}>MAD</span>
          </div>
          <button style={{
            background: colors.green,
            color: colors.sand,
            border: "none",
            borderRadius: "8px",
            padding: "8px 16px",
            fontSize: "12px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "all 0.2s",
            letterSpacing: "0.5px",
          }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
export default function DarVision() {
  const [lang, setLang] = useState("EN");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [wishlist, setWishlist] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [catFilter, setCatFilter] = useState("All");
  const [activeDash, setActiveDash] = useState("overview");
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      showNotif(prev.includes(id) ? "Removed from wishlist" : "Added to wishlist ❤️");
      return next;
    });
  };

  const showNotif = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  const langLabels = { EN: "English", FR: "Français", AR: "العربية" };
  const isRTL = lang === "AR";

  // ============================================================
  // HEADER
  // ============================================================
  const Header = () => (
    <header style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: scrolled ? "rgba(248,243,232,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.08)" : "none",
      transition: "all 0.4s",
      borderBottom: scrolled ? "1px solid rgba(233,201,169,0.4)" : "none",
    }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: "72px", gap: "24px" }}>
        {/* Logo */}
        <div onClick={() => setActiveTab("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: `linear-gradient(135deg, ${colors.terracotta}, ${colors.darkTerracotta})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 12px rgba(198,93,59,0.4)",
            fontSize: "18px",
          }}>🏺</div>
          <span style={{ fontFamily: "'Georgia', serif", fontSize: "22px", fontWeight: "700", color: colors.green, letterSpacing: "-0.5px" }}>
            Dar<span style={{ color: colors.terracotta }}>Vision</span>
          </span>
        </div>

        {/* Search - desktop */}
        <div style={{ flex: 1, maxWidth: "480px", display: "flex", alignItems: "center", background: "rgba(255,255,255,0.9)", borderRadius: "12px", border: `1.5px solid ${colors.sand}`, padding: "0 16px", gap: "10px", height: "44px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <Icon name="search" size={18} color={colors.warmGray} />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search handmade products..."
            style={{ flex: 1, border: "none", background: "transparent", outline: "none", fontSize: "14px", color: colors.green, fontFamily: "inherit" }}
          />
        </div>

        {/* Nav items */}
        <nav style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "auto" }}>
          {/* Lang toggle */}
          <div style={{ display: "flex", background: colors.sand, borderRadius: "8px", padding: "3px", gap: "2px" }}>
            {["EN", "FR", "AR"].map(l => (
              <button key={l} onClick={() => setLang(l)} style={{
                background: lang === l ? colors.green : "transparent",
                color: lang === l ? colors.cream : colors.warmGray,
                border: "none",
                borderRadius: "6px",
                padding: "4px 10px",
                fontSize: "11px",
                fontWeight: "700",
                cursor: "pointer",
                transition: "all 0.2s",
                letterSpacing: "0.5px",
              }}>{l}</button>
            ))}
          </div>

          <button onClick={() => { setActiveTab("seller-dash"); }} style={{
            background: "transparent",
            color: colors.green,
            border: `1.5px solid ${colors.green}`,
            borderRadius: "10px",
            padding: "8px 16px",
            fontSize: "13px",
            fontWeight: "700",
            cursor: "pointer",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
          }}>Become a Seller</button>

          <button onClick={() => { setActiveTab("auth"); }} style={{
            background: "transparent",
            color: colors.green,
            border: "none",
            padding: "8px 12px",
            fontSize: "13px",
            fontWeight: "600",
            cursor: "pointer",
          }}>Sign In</button>

          <button onClick={() => { setActiveTab("auth"); }} style={{
            background: `linear-gradient(135deg, ${colors.terracotta}, ${colors.darkTerracotta})`,
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "8px 20px",
            fontSize: "13px",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(198,93,59,0.3)",
            whiteSpace: "nowrap",
          }}>Join Free</button>

          {/* Cart */}
          <button style={{ position: "relative", background: "transparent", border: "none", cursor: "pointer", padding: "8px" }}>
            <Icon name="cart" size={22} color={colors.green} />
            {cartCount > 0 && <span style={{
              position: "absolute", top: "2px", right: "2px",
              background: colors.terracotta, color: "#fff",
              borderRadius: "50%", width: "16px", height: "16px",
              fontSize: "10px", fontWeight: "700",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{cartCount}</span>}
          </button>

          {/* Mobile menu */}
          <button onClick={() => setMobileMenu(!mobileMenu)} style={{ display: "none", background: "transparent", border: "none", cursor: "pointer", padding: "4px" }}>
            <Icon name={mobileMenu ? "x" : "menu"} size={24} color={colors.green} />
          </button>
        </nav>
      </div>
    </header>
  );

  // ============================================================
  // HOMEPAGE
  // ============================================================
  const Homepage = () => {
    const filtered = catFilter === "All" ? featuredProducts : featuredProducts.filter(p => p.category === catFilter);

    return (
      <div>
        {/* HERO */}
        <section style={{
          minHeight: "100vh",
          background: `linear-gradient(160deg, ${colors.green} 0%, #2D5A3D 40%, #1A3A28 100%)`,
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: "72px",
        }}>
          {/* Decorative patterns */}
          <div style={{ position: "absolute", inset: 0, opacity: 0.06 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{
                position: "absolute",
                width: `${200 + i * 80}px`,
                height: `${200 + i * 80}px`,
                border: `1.5px solid ${colors.sand}`,
                borderRadius: "50%",
                top: "50%",
                left: "60%",
                transform: `translate(-50%, -50%)`,
                opacity: 1 - i * 0.12,
              }}/>
            ))}
          </div>

          {/* Geometric moroccan pattern */}
          <div style={{ position: "absolute", top: "10%", right: "5%", fontSize: "180px", opacity: 0.08, userSelect: "none" }}>✦</div>
          <div style={{ position: "absolute", bottom: "15%", left: "5%", fontSize: "120px", opacity: 0.06, userSelect: "none" }}>◈</div>

          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center", width: "100%" }}>
            <div>
              {/* Tag */}
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(233,201,169,0.15)",
                border: "1px solid rgba(233,201,169,0.3)",
                borderRadius: "100px",
                padding: "6px 16px 6px 8px",
                marginBottom: "32px",
              }}>
                <span style={{ background: colors.terracotta, borderRadius: "100px", padding: "2px 10px", fontSize: "11px", color: "#fff", fontWeight: "700" }}>NEW</span>
                <span style={{ color: colors.sand, fontSize: "13px" }}>Morocco's #1 Handmade Marketplace</span>
              </div>

              <h1 style={{
                fontFamily: "'Georgia', serif",
                fontSize: "clamp(36px, 5vw, 62px)",
                fontWeight: "700",
                color: colors.cream,
                lineHeight: "1.15",
                marginBottom: "24px",
                letterSpacing: "-1px",
              }}>
                Discover <span style={{ color: colors.sand, fontStyle: "italic" }}>Authentic</span><br />
                Handmade Moroccan<br />
                <span style={{ color: colors.terracotta }}>Creations</span>
              </h1>

              <p style={{ color: "rgba(233,201,169,0.75)", fontSize: "17px", lineHeight: "1.7", marginBottom: "40px", maxWidth: "460px" }}>
                Connect directly with verified Moroccan artisans. From the souks of Marrakech to your doorstep — authentic, handmade, and one-of-a-kind.
              </p>

              {/* Hero search */}
              <div style={{ display: "flex", gap: "0", background: "#fff", borderRadius: "14px", padding: "6px", boxShadow: "0 20px 60px rgba(0,0,0,0.3)", marginBottom: "32px", maxWidth: "520px" }}>
                <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 16px", gap: "10px" }}>
                  <Icon name="search" size={18} color={colors.warmGray} />
                  <input
                    placeholder="Try 'Leather bag' or 'Zellige bowl'..."
                    style={{ flex: 1, border: "none", outline: "none", fontSize: "14px", color: colors.green, background: "transparent", fontFamily: "inherit" }}
                  />
                </div>
                <button style={{
                  background: `linear-gradient(135deg, ${colors.terracotta}, ${colors.darkTerracotta})`,
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "12px 24px",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}>Explore Now</button>
              </div>

              {/* CTAs */}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button onClick={() => setActiveTab("seller-dash")} style={{
                  background: "transparent",
                  color: colors.sand,
                  border: `1.5px solid rgba(233,201,169,0.4)`,
                  borderRadius: "10px",
                  padding: "12px 24px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}>
                  <Icon name="trending" size={16} color={colors.sand} />
                  Become a Seller
                </button>
              </div>

              {/* Stats */}
              <div style={{ display: "flex", gap: "32px", marginTop: "48px", paddingTop: "32px", borderTop: "1px solid rgba(233,201,169,0.15)" }}>
                {stats.slice(0, 3).map(s => (
                  <div key={s.label}>
                    <div style={{ fontSize: "24px", fontWeight: "800", color: colors.sand, fontFamily: "'Georgia', serif" }}>{s.value}</div>
                    <div style={{ fontSize: "12px", color: "rgba(233,201,169,0.6)", marginTop: "2px" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product showcase */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", position: "relative" }}>
              {featuredProducts.slice(0, 4).map((p, i) => (
                <div key={p.id} style={{
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(233,201,169,0.15)",
                  borderRadius: "16px",
                  padding: "20px",
                  transform: i % 2 === 1 ? "translateY(24px)" : "translateY(0)",
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}>
                  <div style={{ fontSize: "48px", marginBottom: "12px" }}>{p.image}</div>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: colors.cream, marginBottom: "4px" }}>{p.title}</div>
                  <div style={{ fontSize: "12px", color: "rgba(233,201,169,0.6)", marginBottom: "8px" }}>{p.seller}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: colors.sand, fontWeight: "800", fontSize: "16px" }}>{p.price} MAD</span>
                    <Badge text={p.badge} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section style={{ padding: "80px 24px", background: colors.cream }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <p style={{ color: colors.terracotta, fontSize: "13px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "12px" }}>Explore by Category</p>
              <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "40px", fontWeight: "700", color: colors.green, letterSpacing: "-0.5px" }}>Find Your Perfect Piece</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
              {categories.map(cat => (
                <div key={cat.id} onClick={() => { setCatFilter(cat.name); }} style={{
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "28px 20px",
                  textAlign: "center",
                  cursor: "pointer",
                  border: `2px solid ${catFilter === cat.name ? colors.terracotta : "transparent"}`,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                  transition: "all 0.3s",
                }}>
                  <div style={{ fontSize: "40px", marginBottom: "12px" }}>{cat.emoji}</div>
                  <div style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "4px" }}>{cat.name}</div>
                  {lang === "AR" && <div style={{ fontSize: "13px", color: colors.warmGray, marginBottom: "4px" }}>{cat.ar}</div>}
                  <div style={{ fontSize: "12px", color: colors.warmGray }}>{cat.count.toLocaleString()} products</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PRODUCTS */}
        <section style={{ padding: "80px 24px", background: "#fff" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <p style={{ color: colors.terracotta, fontSize: "13px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "12px" }}>Handpicked for You</p>
                <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "40px", fontWeight: "700", color: colors.green, letterSpacing: "-0.5px" }}>Featured Products</h2>
              </div>

              {/* Filter pills */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["All", ...categories.map(c => c.name).slice(0, 5)].map(f => (
                  <button key={f} onClick={() => setCatFilter(f)} style={{
                    background: catFilter === f ? colors.green : colors.cream,
                    color: catFilter === f ? colors.cream : colors.warmGray,
                    border: "none",
                    borderRadius: "100px",
                    padding: "8px 18px",
                    fontSize: "13px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}>{f}</button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
              {(catFilter === "All" ? featuredProducts : featuredProducts.filter(p => p.category === catFilter)).map(product => (
                <ProductCard key={product.id} product={product} wishlist={wishlist} toggleWishlist={toggleWishlist} />
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section style={{ padding: "80px 24px", background: colors.green }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <p style={{ color: colors.sand, fontSize: "13px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "12px", opacity: 0.7 }}>Simple Process</p>
              <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "40px", fontWeight: "700", color: colors.cream, letterSpacing: "-0.5px" }}>How DarVision Works</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px" }}>
              {steps.map((step, i) => (
                <div key={i} style={{ textAlign: "center", position: "relative" }}>
                  {i < steps.length - 1 && (
                    <div style={{ position: "absolute", top: "32px", left: "60%", right: "-10%", height: "1px", background: "rgba(233,201,169,0.2)", display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
                      <Icon name="arrow" size={16} color={`rgba(233,201,169,0.3)`} />
                    </div>
                  )}
                  <div style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "18px",
                    background: "rgba(233,201,169,0.1)",
                    border: "1px solid rgba(233,201,169,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                  }}>
                    <Icon name={step.icon} size={28} color={colors.sand} />
                  </div>
                  <div style={{ fontSize: "12px", color: colors.terracotta, fontWeight: "700", letterSpacing: "2px", marginBottom: "8px" }}>{step.step}</div>
                  <h3 style={{ fontSize: "20px", fontWeight: "700", color: colors.cream, marginBottom: "12px" }}>{step.title}</h3>
                  <p style={{ fontSize: "14px", color: "rgba(233,201,169,0.65)", lineHeight: "1.7" }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY DARVISION */}
        <section style={{ padding: "80px 24px", background: colors.lightSand }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
            <div>
              <p style={{ color: colors.terracotta, fontSize: "13px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "12px" }}>Why Choose Us</p>
              <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "40px", fontWeight: "700", color: colors.green, letterSpacing: "-0.5px", marginBottom: "32px" }}>Craftsmanship You Can Trust</h2>

              {[
                { icon: "shield", title: "Verified Artisans", desc: "Every seller is manually reviewed and approved by our team to ensure authenticity." },
                { icon: "check", title: "100% Handmade Guarantee", desc: "All products are genuine handmade creations — no mass-produced goods, ever." },
                { icon: "package", title: "Secure Escrow Payments", desc: "Your payment is held safely until you confirm receipt and satisfaction." },
                { icon: "message", title: "Direct Seller Messaging", desc: "Communicate directly with artisans to request custom orders and ask questions." },
              ].map((f, i) => (
                <div key={i} style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: `linear-gradient(135deg, ${colors.terracotta}20, ${colors.terracotta}10)`,
                    border: `1px solid ${colors.terracotta}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon name={f.icon} size={22} color={colors.terracotta} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "6px" }}>{f.title}</h4>
                    <p style={{ fontSize: "14px", color: colors.warmGray, lineHeight: "1.6" }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {stats.map((s, i) => (
                <div key={i} style={{
                  background: i === 0 ? colors.green : i === 1 ? colors.terracotta : "#fff",
                  borderRadius: "20px",
                  padding: "32px 24px",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                }}>
                  <div style={{
                    fontFamily: "'Georgia', serif",
                    fontSize: "32px",
                    fontWeight: "800",
                    color: i < 2 ? colors.sand : colors.green,
                    marginBottom: "8px",
                  }}>{s.value}</div>
                  <div style={{ fontSize: "13px", color: i < 2 ? "rgba(233,201,169,0.7)" : colors.warmGray, fontWeight: "500" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section style={{
          padding: "80px 24px",
          background: `linear-gradient(135deg, ${colors.terracotta} 0%, ${colors.darkTerracotta} 100%)`,
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.1 }}>
            {[...Array(3)].map((_, i) => (
              <div key={i} style={{
                position: "absolute",
                width: `${300 + i * 150}px`,
                height: `${300 + i * 150}px`,
                border: "1px solid #fff",
                borderRadius: "50%",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}/>
            ))}
          </div>
          <div style={{ position: "relative", maxWidth: "640px", margin: "0 auto" }}>
            <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "44px", fontWeight: "700", color: "#fff", marginBottom: "16px", letterSpacing: "-0.5px" }}>
              Share Your Craft with Morocco
            </h2>
            <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.8)", lineHeight: "1.7", marginBottom: "40px" }}>
              Join 12,400+ artisans already selling on DarVision. Start your shop today — it's free to join.
            </p>
            <button onClick={() => setActiveTab("seller-dash")} style={{
              background: "#fff",
              color: colors.terracotta,
              border: "none",
              borderRadius: "12px",
              padding: "16px 40px",
              fontSize: "16px",
              fontWeight: "800",
              cursor: "pointer",
              boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              letterSpacing: "0.5px",
            }}>
              Open Your Shop →
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ background: colors.green, color: colors.sand, padding: "64px 24px 32px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "48px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ fontSize: "24px" }}>🏺</div>
                  <span style={{ fontFamily: "'Georgia', serif", fontSize: "22px", fontWeight: "700", color: colors.cream }}>Dar<span style={{ color: colors.sand }}>Vision</span></span>
                </div>
                <p style={{ fontSize: "14px", color: "rgba(233,201,169,0.65)", lineHeight: "1.7", maxWidth: "280px" }}>
                  Morocco's premier marketplace for authentic handmade craftsmanship. Connecting artisans with the world.
                </p>
              </div>

              {[
                { title: "Marketplace", links: ["Browse Products", "Categories", "Sellers", "Featured"] },
                { title: "Sellers", links: ["Become a Seller", "Seller Agreement", "Seller Dashboard", "Commission Info"] },
                { title: "Company", links: ["About DarVision", "Contact", "Terms", "Privacy Policy"] },
              ].map(col => (
                <div key={col.title}>
                  <h4 style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", color: colors.cream, marginBottom: "16px" }}>{col.title}</h4>
                  {col.links.map(link => (
                    <div key={link} style={{ fontSize: "14px", color: "rgba(233,201,169,0.6)", marginBottom: "10px", cursor: "pointer" }}>{link}</div>
                  ))}
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid rgba(233,201,169,0.15)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <p style={{ fontSize: "13px", color: "rgba(233,201,169,0.45)" }}>© 2025 DarVision. All rights reserved. Made with ❤️ in Morocco.</p>
              <div style={{ display: "flex", gap: "16px" }}>
                {["🇲🇦 Morocco", "🌍 International"].map(l => (
                  <span key={l} style={{ fontSize: "12px", color: "rgba(233,201,169,0.45)" }}>{l}</span>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  };

  // ============================================================
  // AUTH PAGE
  // ============================================================
  const AuthPage = () => {
    const [mode, setMode] = useState("signin");
    const [role, setRole] = useState("buyer");

    return (
      <div style={{ minHeight: "100vh", background: colors.cream, display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 24px 40px" }}>
        <div style={{ width: "100%", maxWidth: "460px" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>🏺</div>
            <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "32px", color: colors.green, fontWeight: "700", marginBottom: "8px" }}>Welcome to DarVision</h1>
            <p style={{ color: colors.warmGray, fontSize: "14px" }}>Morocco's #1 Handmade Marketplace</p>
          </div>

          <div style={{ background: "#fff", borderRadius: "20px", padding: "36px", boxShadow: "0 8px 48px rgba(0,0,0,0.08)" }}>
            {/* Toggle */}
            <div style={{ display: "flex", background: colors.cream, borderRadius: "10px", padding: "4px", marginBottom: "28px" }}>
              {["signin", "join"].map(m => (
                <button key={m} onClick={() => setMode(m)} style={{
                  flex: 1,
                  background: mode === m ? "#fff" : "transparent",
                  color: mode === m ? colors.green : colors.warmGray,
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow: mode === m ? "0 2px 8px rgba(0,0,0,0.08)" : "none",
                  transition: "all 0.2s",
                }}>{m === "signin" ? "Sign In" : "Join Free"}</button>
              ))}
            </div>

            {mode === "join" && (
              <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
                {["buyer", "seller"].map(r => (
                  <button key={r} onClick={() => setRole(r)} style={{
                    flex: 1,
                    background: role === r ? colors.green : colors.cream,
                    color: role === r ? "#fff" : colors.warmGray,
                    border: "none",
                    borderRadius: "8px",
                    padding: "10px",
                    fontSize: "13px",
                    fontWeight: "700",
                    cursor: "pointer",
                    textTransform: "capitalize",
                    transition: "all 0.2s",
                  }}>{r === "seller" ? "🏺 " : "🛍️ "}{r.charAt(0).toUpperCase() + r.slice(1)}</button>
                ))}
              </div>
            )}

            {mode === "join" && (
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: colors.green, marginBottom: "6px" }}>Full Name</label>
                <input placeholder="Ahmed El Fassi" style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: `1.5px solid ${colors.sand}`, fontSize: "14px", outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
              </div>
            )}

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: colors.green, marginBottom: "6px" }}>Email Address</label>
              <input type="email" placeholder="you@example.com" style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: `1.5px solid ${colors.sand}`, fontSize: "14px", outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: colors.green, marginBottom: "6px" }}>Password</label>
              <input type="password" placeholder="••••••••" style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: `1.5px solid ${colors.sand}`, fontSize: "14px", outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
            </div>

            <button onClick={() => { setActiveTab("home"); showNotif(mode === "signin" ? "Welcome back! 👋" : "Account created! Welcome to DarVision 🏺"); }} style={{
              width: "100%",
              background: `linear-gradient(135deg, ${colors.terracotta}, ${colors.darkTerracotta})`,
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              padding: "14px",
              fontSize: "15px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 6px 20px rgba(198,93,59,0.35)",
              marginBottom: "16px",
            }}>
              {mode === "signin" ? "Sign In" : `Join as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ flex: 1, height: "1px", background: colors.sand }}/>
              <span style={{ fontSize: "12px", color: colors.warmGray }}>or</span>
              <div style={{ flex: 1, height: "1px", background: colors.sand }}/>
            </div>

            <button style={{
              width: "100%",
              background: "#fff",
              color: colors.green,
              border: `1.5px solid ${colors.sand}`,
              borderRadius: "10px",
              padding: "12px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}>
              <span>🇬</span> Continue with Google
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================
  // SELLER DASHBOARD
  // ============================================================
  const SellerDashboard = () => {
    const tabs = [
      { id: "overview", label: "Overview", icon: "trending" },
      { id: "products", label: "Products", icon: "package" },
      { id: "orders", label: "Orders", icon: "cart" },
      { id: "messages", label: "Messages", icon: "message" },
      { id: "wallet", label: "Wallet", icon: "shield" },
    ];

    const mockOrders = [
      { id: "#ORD-1201", product: "Zellige Bowl", buyer: "Sara K.", amount: 320, status: "Shipped", date: "Feb 20" },
      { id: "#ORD-1198", product: "Leather Bag", buyer: "Tom R.", amount: 850, status: "Completed", date: "Feb 18" },
      { id: "#ORD-1195", product: "Silver Necklace", buyer: "Amina B.", amount: 580, status: "Processing", date: "Feb 16" },
      { id: "#ORD-1190", product: "Cedar Box", buyer: "Pierre L.", amount: 450, status: "Completed", date: "Feb 14" },
    ];

    const statusColors = {
      Shipped: { bg: "#E0F2FE", color: "#0369A1" },
      Completed: { bg: "#D1FAE5", color: "#065F46" },
      Processing: { bg: "#FEF3C7", color: "#92400E" },
      Cancelled: { bg: "#FEE2E2", color: "#991B1B" },
    };

    return (
      <div style={{ minHeight: "100vh", background: colors.cream, paddingTop: "72px" }}>
        <div style={{ display: "flex" }}>
          {/* Sidebar */}
          <div style={{ width: "240px", background: colors.green, minHeight: "calc(100vh - 72px)", padding: "32px 16px", flexShrink: 0 }}>
            <div style={{ marginBottom: "32px", padding: "0 8px" }}>
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>🏺</div>
              <div style={{ fontSize: "16px", fontWeight: "700", color: colors.cream }}>Fatima's Pottery</div>
              <div style={{ fontSize: "12px", color: "rgba(233,201,169,0.6)", marginTop: "4px" }}>Verified Seller ✓</div>
              <div style={{ display: "flex", gap: "4px", marginTop: "8px" }}>
                {[1,2,3,4,5].map(i => <span key={i} style={{ color: "#F59E0B", fontSize: "12px" }}>★</span>)}
                <span style={{ color: "rgba(233,201,169,0.6)", fontSize: "12px", marginLeft: "4px" }}>4.9</span>
              </div>
            </div>

            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveDash(tab.id)} style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                background: activeDash === tab.id ? "rgba(233,201,169,0.15)" : "transparent",
                color: activeDash === tab.id ? colors.sand : "rgba(233,201,169,0.55)",
                border: activeDash === tab.id ? `1px solid rgba(233,201,169,0.2)` : "1px solid transparent",
                borderRadius: "10px",
                padding: "12px 14px",
                fontSize: "14px",
                fontWeight: activeDash === tab.id ? "700" : "500",
                cursor: "pointer",
                marginBottom: "4px",
                textAlign: "left",
                transition: "all 0.2s",
              }}>
                <Icon name={tab.icon} size={18} color={activeDash === tab.id ? colors.sand : "rgba(233,201,169,0.55)"} />
                {tab.label}
              </button>
            ))}

            <div style={{ marginTop: "auto", paddingTop: "32px" }}>
              <button onClick={() => setActiveTab("admin")} style={{
                width: "100%",
                background: "rgba(198,93,59,0.2)",
                color: colors.sand,
                border: "1px solid rgba(198,93,59,0.3)",
                borderRadius: "10px",
                padding: "10px 14px",
                fontSize: "12px",
                fontWeight: "600",
                cursor: "pointer",
                marginTop: "8px",
              }}>🔑 Admin Panel</button>
            </div>
          </div>

          {/* Main content */}
          <div style={{ flex: 1, padding: "32px", overflow: "auto" }}>
            {activeDash === "overview" && (
              <div>
                <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "28px", color: colors.green, marginBottom: "8px" }}>Dashboard Overview</h1>
                <p style={{ color: colors.warmGray, marginBottom: "32px", fontSize: "14px" }}>Welcome back, Fatima! Here's your performance this month.</p>

                {/* KPI cards */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
                  {[
                    { label: "Total Revenue", value: "12,450 MAD", change: "+18%", icon: "📈" },
                    { label: "Active Orders", value: "7", change: "+3", icon: "📦" },
                    { label: "Products Listed", value: "23", change: "+2", icon: "🏺" },
                    { label: "Avg. Rating", value: "4.9 ★", change: "Excellent", icon: "⭐" },
                  ].map((kpi, i) => (
                    <div key={i} style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                      <div style={{ fontSize: "28px", marginBottom: "8px" }}>{kpi.icon}</div>
                      <div style={{ fontSize: "22px", fontWeight: "800", color: colors.green, marginBottom: "4px" }}>{kpi.value}</div>
                      <div style={{ fontSize: "12px", color: colors.warmGray, marginBottom: "4px" }}>{kpi.label}</div>
                      <div style={{ fontSize: "11px", color: "#10B981", fontWeight: "700" }}>{kpi.change}</div>
                    </div>
                  ))}
                </div>

                {/* Revenue chart placeholder */}
                <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", marginBottom: "24px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "20px" }}>Monthly Revenue (MAD)</h3>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", height: "120px" }}>
                    {[40, 65, 50, 80, 70, 90, 75, 95, 85, 100, 88, 110].map((h, i) => (
                      <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                        <div style={{
                          width: "100%",
                          height: `${h}%`,
                          background: i === 11 ? `linear-gradient(to top, ${colors.terracotta}, ${colors.sand})` : `linear-gradient(to top, ${colors.green}30, ${colors.green}15)`,
                          borderRadius: "6px 6px 0 0",
                          transition: "all 0.3s",
                        }}/>
                        <div style={{ fontSize: "9px", color: colors.warmGray }}>
                          {["J","F","M","A","M","J","J","A","S","O","N","D"][i]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent orders */}
                <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "20px" }}>Recent Orders</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr>
                        {["Order ID", "Product", "Buyer", "Amount", "Status", "Date"].map(h => (
                          <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: "11px", color: colors.warmGray, fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", borderBottom: `1px solid ${colors.cream}` }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {mockOrders.map(order => (
                        <tr key={order.id} style={{ borderBottom: `1px solid ${colors.cream}` }}>
                          <td style={{ padding: "12px", fontSize: "13px", fontWeight: "700", color: colors.terracotta }}>{order.id}</td>
                          <td style={{ padding: "12px", fontSize: "13px", color: colors.green }}>{order.product}</td>
                          <td style={{ padding: "12px", fontSize: "13px", color: colors.warmGray }}>{order.buyer}</td>
                          <td style={{ padding: "12px", fontSize: "13px", fontWeight: "700", color: colors.green }}>{order.amount} MAD</td>
                          <td style={{ padding: "12px" }}>
                            <span style={{
                              background: statusColors[order.status]?.bg,
                              color: statusColors[order.status]?.color,
                              padding: "3px 10px",
                              borderRadius: "100px",
                              fontSize: "11px",
                              fontWeight: "700",
                            }}>{order.status}</span>
                          </td>
                          <td style={{ padding: "12px", fontSize: "12px", color: colors.warmGray }}>{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeDash === "wallet" && (
              <div>
                <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "28px", color: colors.green, marginBottom: "32px" }}>Wallet & Withdrawals</h1>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "32px" }}>
                  <div style={{ background: `linear-gradient(135deg, ${colors.green}, ${colors.darkGreen})`, borderRadius: "20px", padding: "32px", color: colors.sand }}>
                    <div style={{ fontSize: "13px", opacity: 0.7, marginBottom: "8px", letterSpacing: "1px" }}>AVAILABLE BALANCE</div>
                    <div style={{ fontFamily: "'Georgia', serif", fontSize: "42px", fontWeight: "800", marginBottom: "8px" }}>8,240</div>
                    <div style={{ fontSize: "16px", opacity: 0.7 }}>MAD</div>
                    <div style={{ marginTop: "24px", fontSize: "12px", opacity: 0.55 }}>Commission already deducted (15%)</div>
                  </div>
                  <div style={{ background: "#fff", borderRadius: "20px", padding: "32px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                    <div style={{ fontSize: "13px", color: colors.warmGray, marginBottom: "16px", fontWeight: "700" }}>REQUEST WITHDRAWAL</div>
                    <input placeholder="Amount (MAD)" style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: `1.5px solid ${colors.sand}`, fontSize: "14px", outline: "none", fontFamily: "inherit", boxSizing: "border-box", marginBottom: "12px" }} />
                    <select style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: `1.5px solid ${colors.sand}`, fontSize: "14px", outline: "none", fontFamily: "inherit", boxSizing: "border-box", marginBottom: "16px", background: "#fff" }}>
                      <option>Bank Transfer (CIH Bank)</option>
                      <option>Wafacash</option>
                      <option>Cash Plus</option>
                    </select>
                    <button style={{ width: "100%", background: `linear-gradient(135deg, ${colors.terracotta}, ${colors.darkTerracotta})`, color: "#fff", border: "none", borderRadius: "10px", padding: "12px", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>
                      Request Withdrawal
                    </button>
                  </div>
                </div>

                <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "16px" }}>Transaction History</h3>
                  {[
                    { desc: "Order #1201 - Zellige Bowl", amount: "+272 MAD", note: "After 15% commission", date: "Feb 20", type: "credit" },
                    { desc: "Order #1198 - Leather Bag", amount: "+722 MAD", note: "After 15% commission", date: "Feb 18", type: "credit" },
                    { desc: "Withdrawal to CIH Bank", amount: "-5,000 MAD", note: "Processed in 2-3 days", date: "Feb 15", type: "debit" },
                    { desc: "Order #1190 - Cedar Box", amount: "+382 MAD", note: "After 15% commission", date: "Feb 14", type: "credit" },
                  ].map((tx, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: i < 3 ? `1px solid ${colors.cream}` : "none" }}>
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: "600", color: colors.green }}>{tx.desc}</div>
                        <div style={{ fontSize: "12px", color: colors.warmGray, marginTop: "2px" }}>{tx.note} · {tx.date}</div>
                      </div>
                      <div style={{ fontSize: "16px", fontWeight: "800", color: tx.type === "credit" ? "#10B981" : colors.terracotta }}>{tx.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeDash === "products" && (
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px" }}>
                  <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "28px", color: colors.green }}>My Products</h1>
                  <button style={{ background: `linear-gradient(135deg, ${colors.terracotta}, ${colors.darkTerracotta})`, color: "#fff", border: "none", borderRadius: "10px", padding: "12px 24px", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>+ Add Product</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                  {featuredProducts.slice(0, 3).map(p => (
                    <div key={p.id} style={{ background: "#fff", borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                      <div style={{ height: "140px", background: colors.cream, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "56px" }}>{p.image}</div>
                      <div style={{ padding: "16px" }}>
                        <h3 style={{ fontSize: "14px", fontWeight: "700", color: colors.green, marginBottom: "4px" }}>{p.title}</h3>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
                          <span style={{ fontSize: "16px", fontWeight: "800", color: colors.terracotta }}>{p.price} MAD</span>
                          <span style={{ background: "#D1FAE5", color: "#065F46", fontSize: "11px", fontWeight: "700", padding: "3px 8px", borderRadius: "6px" }}>Approved</span>
                        </div>
                        <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                          <button style={{ flex: 1, background: colors.cream, color: colors.green, border: "none", borderRadius: "8px", padding: "8px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>Edit</button>
                          <button style={{ flex: 1, background: "#FEE2E2", color: "#991B1B", border: "none", borderRadius: "8px", padding: "8px", fontSize: "12px", fontWeight: "600", cursor: "pointer" }}>Delete</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(activeDash === "orders" || activeDash === "messages") && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh", flexDirection: "column", gap: "16px" }}>
                <div style={{ fontSize: "64px" }}>{activeDash === "messages" ? "💬" : "📦"}</div>
                <h2 style={{ fontFamily: "'Georgia', serif", fontSize: "24px", color: colors.green }}>
                  {activeDash === "messages" ? "Messaging System" : "Order Management"}
                </h2>
                <p style={{ color: colors.warmGray, textAlign: "center", maxWidth: "320px" }}>
                  Full {activeDash === "messages" ? "real-time messaging" : "order management"} interface available in the production build.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================
  // ADMIN PANEL
  // ============================================================
  const AdminPanel = () => {
    const [commission, setCommission] = useState(15);

    const pendingSellers = [
      { name: "Hassan Pottery", city: "Fès", applied: "Feb 22", docs: "Verified" },
      { name: "Riad Leather Works", city: "Marrakech", applied: "Feb 21", docs: "Pending" },
      { name: "Tetouan Textiles", city: "Tétouan", applied: "Feb 20", docs: "Verified" },
    ];

    return (
      <div style={{ minHeight: "100vh", background: "#F0F4F8", paddingTop: "72px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "32px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "32px" }}>
            <div>
              <h1 style={{ fontFamily: "'Georgia', serif", fontSize: "28px", color: colors.green, marginBottom: "4px" }}>Admin Panel</h1>
              <p style={{ color: colors.warmGray, fontSize: "14px" }}>DarVision Platform Control Center</p>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <button onClick={() => setActiveTab("seller-dash")} style={{ background: colors.green, color: colors.sand, border: "none", borderRadius: "10px", padding: "10px 20px", fontSize: "13px", fontWeight: "700", cursor: "pointer" }}>
                ← Back to Dashboard
              </button>
            </div>
          </div>

          {/* KPIs */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px", marginBottom: "32px" }}>
            {[
              { label: "Total Revenue", value: "2.4M MAD", icon: "💰", color: colors.green },
              { label: "Commission Earned", value: "360K MAD", icon: "📊", color: colors.terracotta },
              { label: "Active Users", value: "8,420", icon: "👥", color: "#0369A1" },
              { label: "Pending Sellers", value: "12", icon: "⏳", color: "#D97706" },
              { label: "Pending Products", value: "34", icon: "🔎", color: "#7C3AED" },
            ].map((kpi, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "14px", padding: "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize: "24px", marginBottom: "8px" }}>{kpi.icon}</div>
                <div style={{ fontSize: "20px", fontWeight: "800", color: kpi.color, marginBottom: "4px" }}>{kpi.value}</div>
                <div style={{ fontSize: "11px", color: colors.warmGray, fontWeight: "600" }}>{kpi.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
            {/* Pending Sellers */}
            <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
              <h3 style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "20px" }}>🏺 Pending Seller Approvals</h3>
              {pendingSellers.map((seller, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: i < pendingSellers.length - 1 ? `1px solid ${colors.cream}` : "none" }}>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: "700", color: colors.green }}>{seller.name}</div>
                    <div style={{ fontSize: "12px", color: colors.warmGray, marginTop: "2px" }}>{seller.city} · Applied {seller.applied}</div>
                    <span style={{ fontSize: "10px", background: seller.docs === "Verified" ? "#D1FAE5" : "#FEF3C7", color: seller.docs === "Verified" ? "#065F46" : "#92400E", padding: "2px 6px", borderRadius: "4px", fontWeight: "700", marginTop: "4px", display: "inline-block" }}>{seller.docs}</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button onClick={() => showNotif(`${seller.name} approved! ✓`)} style={{ background: "#D1FAE5", color: "#065F46", border: "none", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}>Approve</button>
                    <button style={{ background: "#FEE2E2", color: "#991B1B", border: "none", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}>Reject</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Commission & Settings */}
            <div>
              <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)", marginBottom: "16px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "20px" }}>⚙️ Commission Settings</h3>
                <div style={{ marginBottom: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontSize: "14px", color: colors.warmGray }}>Platform Commission</span>
                    <span style={{ fontSize: "20px", fontWeight: "800", color: colors.terracotta }}>{commission}%</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    value={commission}
                    onChange={e => setCommission(Number(e.target.value))}
                    style={{ width: "100%", accentColor: colors.terracotta }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: colors.warmGray, marginTop: "4px" }}>
                    <span>5%</span><span>30%</span>
                  </div>
                </div>
                <div style={{ background: colors.cream, borderRadius: "10px", padding: "12px", marginBottom: "16px" }}>
                  <div style={{ fontSize: "12px", color: colors.warmGray, marginBottom: "4px" }}>Seller receives per 100 MAD sale:</div>
                  <div style={{ fontSize: "18px", fontWeight: "800", color: colors.green }}>{100 - commission} MAD</div>
                </div>
                <button onClick={() => showNotif(`Commission updated to ${commission}% ✓`)} style={{ width: "100%", background: colors.green, color: colors.sand, border: "none", borderRadius: "10px", padding: "12px", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>
                  Save Commission Rate
                </button>
              </div>

              <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                <h3 style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "16px" }}>⚡ Quick Actions</h3>
                {[
                  { label: "🔎 Review Pending Products (34)", action: "Opening product review queue..." },
                  { label: "💰 Process Withdrawal Requests", action: "Opening withdrawal queue..." },
                  { label: "🚫 Manage Disputes (3 open)", action: "Opening dispute center..." },
                  { label: "📊 Export Analytics Report", action: "Generating report..." },
                ].map((action, i) => (
                  <button key={i} onClick={() => showNotif(action.action)} style={{
                    width: "100%",
                    background: colors.cream,
                    color: colors.green,
                    border: "none",
                    borderRadius: "10px",
                    padding: "12px 16px",
                    fontSize: "13px",
                    fontWeight: "600",
                    cursor: "pointer",
                    textAlign: "left",
                    marginBottom: "8px",
                    transition: "all 0.2s",
                  }}>{action.label}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Platform Analytics */}
          <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: colors.green, marginBottom: "20px" }}>📈 Platform Revenue (MAD)</h3>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", height: "140px" }}>
              {[60, 75, 50, 90, 80, 100, 85, 110, 95, 130, 115, 150].map((h, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                  <div style={{ fontSize: "9px", color: colors.warmGray, fontWeight: "700" }}>{Math.round(h * 20)}K</div>
                  <div style={{
                    width: "100%",
                    height: `${h}%`,
                    background: i === 11
                      ? `linear-gradient(to top, ${colors.terracotta}, ${colors.sand})`
                      : `linear-gradient(to top, ${colors.green}40, ${colors.green}20)`,
                    borderRadius: "6px 6px 0 0",
                  }}/>
                  <div style={{ fontSize: "9px", color: colors.warmGray }}>
                    {["J","F","M","A","M","J","J","A","S","O","N","D"][i]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div style={{ fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif", direction: isRTL ? "rtl" : "ltr" }}>
      {/* Global styles */}
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        button { font-family: inherit; }
        input { font-family: inherit; }
        select { font-family: inherit; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${colors.cream}; }
        ::-webkit-scrollbar-thumb { background: ${colors.sand}; border-radius: 3px; }
        
        @media (max-width: 768px) {
          nav button:not(:last-child):not(:first-child) { display: none !important; }
        }
      `}</style>

      {/* Notification toast */}
      {notification && (
        <div style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          background: colors.green,
          color: colors.sand,
          padding: "14px 24px",
          borderRadius: "12px",
          fontSize: "14px",
          fontWeight: "600",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          zIndex: 1000,
          animation: "slideIn 0.3s ease",
        }}>
          {notification}
        </div>
      )}

      <Header />

      {/* Navigation indicator */}
      {activeTab !== "home" && (
        <div style={{ position: "fixed", top: "72px", left: 0, right: 0, background: colors.sand, zIndex: 99, display: "flex", alignItems: "center", gap: "8px", padding: "8px 24px", fontSize: "13px", color: colors.warmGray }}>
          <span onClick={() => setActiveTab("home")} style={{ color: colors.terracotta, cursor: "pointer", fontWeight: "600" }}>Home</span>
          <span>›</span>
          <span style={{ fontWeight: "600", color: colors.green, textTransform: "capitalize" }}>
            {activeTab === "seller-dash" ? "Seller Dashboard" : activeTab === "admin" ? "Admin Panel" : activeTab === "auth" ? "Authentication" : activeTab}
          </span>
        </div>
      )}

      {/* Pages */}
      <div style={{ paddingTop: activeTab !== "home" ? "36px" : "0" }}>
        {activeTab === "home" && <Homepage />}
        {activeTab === "auth" && <AuthPage />}
        {activeTab === "seller-dash" && <SellerDashboard />}
        {activeTab === "admin" && <AdminPanel />}
      </div>
    </div>
  );
}
