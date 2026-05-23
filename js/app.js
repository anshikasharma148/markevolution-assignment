function getBasePath() {
  const path = window.location.pathname;
  if (path.includes("/") && !path.endsWith(".html") && path.split("/").length > 2) {
    return "../";
  }
  return "";
}

function renderHeader(options = {}) {
  const { heroOverlay = false, activePage = "" } = options;
  const base = "";
  const overlayClass = heroOverlay ? " hero-overlay" : " no-hero scrolled";

  return `
    <header class="site-header${overlayClass}" id="site-header">
      <div class="container header-inner">
        <nav class="header-nav-left" aria-label="Main">
          <a href="${base}shop.html" class="nav-link${activePage === "shop" ? " active" : ""}">Shop</a>
          <a href="${base}index.html#bestsellers" class="nav-link">Bestsellers</a>
          <a href="${base}index.html#gallery" class="nav-link">Gallery</a>
          <a href="${base}about.html" class="nav-link${activePage === "about" ? " active" : ""}">About</a>
        </nav>
        <a href="${base}index.html" class="header-logo" aria-label="Maysar Naturals Home">
          <span class="logo-emblem">
            <img src="${base}assets/images/logo.png" alt="Maysar Naturals" width="240" height="132" />
          </span>
        </a>
        <div class="header-actions">
          <form class="header-search" role="search" action="${base}shop.html" method="get">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input type="search" name="q" placeholder="Search Product..." aria-label="Search products" />
          </form>
          <a href="${base}login.html" class="icon-btn" aria-label="Account">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </a>
          <a href="${base}cart.html" class="icon-btn" aria-label="Cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span class="cart-badge" data-count="0">0</span>
          </a>
          <button type="button" class="menu-toggle icon-btn" aria-label="Open menu" aria-expanded="false" id="menu-toggle">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile">
        <a href="${base}shop.html" class="nav-link">Shop</a>
        <a href="${base}index.html#bestsellers" class="nav-link">Bestsellers</a>
        <a href="${base}index.html#gallery" class="nav-link">Gallery</a>
        <a href="${base}about.html" class="nav-link">About</a>
        <a href="${base}cart.html" class="nav-link">Cart</a>
        <a href="${base}login.html" class="nav-link">Login</a>
      </nav>
    </header>
  `;
}

function renderFooter() {
  const base = "";
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <span class="logo-emblem">
              <img src="${base}assets/images/logo.png" alt="Maysar Naturals" width="240" height="132" />
            </span>
            <p>Pure Ayurvedic wellness — ancient formulas, modern purity. Crafted for a balanced life.</p>
          </div>
          <div class="footer-col">
            <h4>Shop</h4>
            <a href="${base}shop.html">All Products</a>
            <a href="${base}shop.html?category=pain-oil">Pain Relief</a>
            <a href="${base}shop.html?category=gut-health">Gut Health</a>
            <a href="${base}shop.html?category=shilajit">Shilajit</a>
          </div>
          <div class="footer-col">
            <h4>Company</h4>
            <a href="${base}about.html">About Us</a>
            <a href="${base}contact.html">Contact</a>
            <a href="${base}index.html#gallery">Gallery</a>
          </div>
          <div class="footer-col">
            <h4>Legal</h4>
            <a href="${base}privacy.html">Privacy Policy</a>
            <a href="${base}terms.html">Terms & Conditions</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} Maysar Naturals. Markevolution.</span>
          <span data-api="analytics">Phase 2: Google Analytics</span>
        </div>
      </div>
    </footer>
  `;
}

function renderProductCard(product) {
  const dots = (product.colors || [])
    .slice(0, 3)
    .map((c) => `<span class="color-dot" style="background:${c}"></span>`)
    .join("");

  const disabled = product.comingSoon ? "disabled" : "";
  const btnLabel = product.comingSoon ? "Soon" : "+ Cart";
  const price = product.comingSoon ? "Coming soon" : formatPrice(product.price);

  const imgUrl = product.images[0];
  const fallback = "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80";

  return `
    <article class="product-card" data-product-id="${product.id}">
      <a href="${product.comingSoon ? "#" : "product.html?id=" + product.id}" class="product-card-image">
        <img src="${imgUrl}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}'" />
        <span class="product-badge">${product.badge}</span>
      </a>
      <div class="product-card-body">
        <div class="color-dots">${dots}</div>
        <h3 class="product-card-title">
          <a href="${product.comingSoon ? "#" : "product.html?id=" + product.id}">${product.name}</a>
        </h3>
        <div class="product-card-footer">
          <span class="product-price">${price}</span>
          <button type="button" class="btn-add-cart" data-add-cart="${product.id}" ${disabled}>${btnLabel}</button>
        </div>
      </div>
    </article>
  `;
}

function initHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const heroOverlay = header.classList.contains("hero-overlay");

  function onScroll() {
    if (window.scrollY > 80) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-cart]");
    if (btn && !btn.disabled) {
      e.preventDefault();
      addToCart(btn.dataset.addCart);
    }
  });

  updateCartBadge();
}

function injectLayout(headerOpts) {
  const headerEl = document.getElementById("header-root");
  const footerEl = document.getElementById("footer-root");
  if (headerEl) headerEl.innerHTML = renderHeader(headerOpts);
  if (footerEl) footerEl.innerHTML = renderFooter();
  initHeader();
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("header-root")) {
    const heroOverlay = document.body.dataset.heroOverlay === "true";
    const activePage = document.body.dataset.activePage || "";
    injectLayout({ heroOverlay, activePage });
  }
});
