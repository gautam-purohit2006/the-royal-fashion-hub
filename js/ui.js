/* ==========================================================================
   The Royal Fashion Hub — Shared UI
   Renders header/footer, theme toggle, toast system, and scroll animations
   on every page so markup isn't duplicated 12 times over.
   ========================================================================== */

function fmt(n){ return "₹" + Number(n).toLocaleString("en-IN"); }

function imgFallback(el, label){
  el.onerror = null;
  const colors = ["0E4635","7A2135","C9A227","123F32"];
  const c = colors[Math.floor(Math.random()*colors.length)];
  el.src = `data:image/svg+xml;utf8,` + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="500">
      <rect width="400" height="500" fill="#${c}"/>
      <text x="50%" y="50%" font-family="Georgia,serif" font-size="26" fill="#F3D57E"
        text-anchor="middle" dominant-baseline="middle">${(label||"Royal Fashion Hub")}</text>
    </svg>`);
}

function currentUser(){ return RFH.Session.current(); }

function requireAuth(roles){
  const u = currentUser();
  if (!u || (roles && !roles.includes(u.role))) {
    window.location.href = "login.html?next=" + encodeURIComponent(location.pathname.split("/").pop());
    return null;
  }
  return u;
}

function toast(msg, type="ok"){
  let wrap = document.getElementById("toast-wrap");
  if (!wrap){ wrap = document.createElement("div"); wrap.id = "toast-wrap"; document.body.appendChild(wrap); }
  const el = document.createElement("div");
  el.className = "toast" + (type === "err" ? " err" : "");
  el.innerHTML = `<span>${type === "err" ? "⚠️" : "✅"}</span><span>${msg}</span>`;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function renderHeader(active){
  const u = currentUser();
  const cartCount = u ? RFH.Cart.count(u.id) : 0;
  const favCount = u ? RFH.Favorites.get(u.id).length : 0;
  const theme = RFH.Theme.get();

  const navLinks = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "shop.html", label: "Shop", key: "shop" },
    { href: "favorites.html", label: "Favorites", key: "favorites" },
    { href: "contact.html", label: "Contact", key: "contact" }
  ];
  if (u && u.role === "owner") navLinks.push({ href: "owner.html", label: "Shop Owner", key: "owner" });
  if (u && u.role === "admin") navLinks.push({ href: "admin.html", label: "Admin", key: "admin" });

  const navHtml = navLinks.map(l =>
    `<a href="${l.href}" class="${active===l.key?'active':''}">${l.label}</a>`
  ).join("");

  const accountHref = u ? "profile.html" : "login.html";
  const accountIcon = u ? "👤" : "🔐";

  document.getElementById("site-header").innerHTML = `
    <div class="container">
      <a href="index.html" class="brand">
        <img src="assets/logo.svg" alt="The Royal Fashion Hub crest logo">
        <span class="brand-text"><b>Royal Fashion Hub</b><span>Diyodar · Est. Boutique</span></span>
      </a>
      <nav class="main-nav" id="mainNav">${navHtml}</nav>
      <div class="header-actions">
        <button class="theme-toggle" id="themeToggle" title="Toggle dark / light mode" aria-label="Toggle theme">
          <span class="knob">${theme==='dark' ? '🌙' : '☀️'}</span>
        </button>
        <a href="favorites.html" class="icon-btn" title="Favorites">♡${favCount?`<span class="badge">${favCount}</span>`:""}</a>
        <a href="cart.html" class="icon-btn" title="Cart">🛍️${cartCount?`<span class="badge">${cartCount}</span>`:""}</a>
        <a href="${accountHref}" class="icon-btn" title="${u? u.name : 'Login'}">${accountIcon}</a>
        <button class="icon-btn hamburger" id="hamburger" title="Menu">☰</button>
      </div>
    </div>`;

  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    RFH.Theme.set(next);
    document.querySelector("#themeToggle .knob").textContent = next === "dark" ? "🌙" : "☀️";
  });

  const nav = document.getElementById("mainNav");
  document.getElementById("hamburger").addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}

function renderFooter(){
  document.getElementById("site-footer").innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand"><img src="assets/logo.svg" alt="logo"><b>Royal Fashion Hub</b></div>
          <p>Wear the Crown of Style. Curated menswear, womenswear, kidswear and ethnic collections from the heart of Diyodar.</p>
          <div class="social-row">
            <a href="#" title="Instagram">📷</a><a href="#" title="Facebook">📘</a><a href="#" title="WhatsApp">💬</a>
          </div>
        </div>
        <div><h4>Shop</h4><ul>
          <li><a href="shop.html?cat=men">Men</a></li>
          <li><a href="shop.html?cat=women">Women</a></li>
          <li><a href="shop.html?cat=kids">Kids</a></li>
          <li><a href="shop.html?cat=ethnic">Ethnic Wear</a></li>
          <li><a href="shop.html?cat=footwear">Footwear</a></li>
        </ul></div>
        <div><h4>Account</h4><ul>
          <li><a href="profile.html">My Profile</a></li>
          <li><a href="cart.html">My Cart</a></li>
          <li><a href="favorites.html">Favorites</a></li>
          <li><a href="login.html">Login / Register</a></li>
        </ul></div>
        <div><h4>Visit Us</h4>
          <p>📍 Diyodar, Gujarat 385330, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ hello@royalfashionhub.com</p>
          <p>🕒 Mon–Sun, 10:00 AM – 9:00 PM</p>
        </div>
      </div>
      <div class="footer-bottom">© ${new Date().getFullYear()} The Royal Fashion Hub, Diyodar. All rights reserved. · Demo storefront for portfolio purposes.</div>
    </div>`;
}

function initTheme(){
  document.documentElement.setAttribute("data-theme", RFH.Theme.get());
}

function initScrollReveal(){
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .15 });
  els.forEach(el => io.observe(el));
}

function openModal(html){
  const overlay = document.getElementById("modalOverlay");
  const box = document.getElementById("modalBox");
  if (!overlay || !box) return;
  box.innerHTML = `<button class="modal-close" id="modalCloseBtn">✕</button><div style="clear:both"></div>${html}`;
  overlay.classList.add("open");
  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
}
function closeModal(){
  const overlay = document.getElementById("modalOverlay");
  if (overlay) overlay.classList.remove("open");
}

function ratingStars(r){
  const full = Math.round(r);
  return "★".repeat(full) + "☆".repeat(5-full);
}

/* Boot sequence common to every page */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  const active = document.body.dataset.page || "";
  renderHeader(active);
  renderFooter();
  initScrollReveal();
  if (window.pageInit) window.pageInit();
  setTimeout(initScrollReveal, 60); // catch content injected by pageInit
});
