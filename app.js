/* ═══════════════════════════════════════════
   LUXE & CO. — Application
   ═══════════════════════════════════════════ */

'use strict';

// ─── PRODUCT DATA ─────────────────────────

const PRODUCTS = [
  { id: 'p1', name: 'Wireless Noise-Canceling Headphones', category: 'electronics', price: 299, rating: 4.8, reviews: 234, image: '🎧', badge: 'best', desc: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and ultra-comfortable memory foam cushions.', featured: true, newest: true },
  { id: 'p2', name: 'Handcrafted Leather Weekender Bag', category: 'accessories', price: 189, rating: 4.7, reviews: 156, image: '👜', badge: 'new', desc: 'Full-grain leather duffle bag with brass hardware, removable shoulder strap, and spacious interior compartments.', featured: true, newest: true },
  { id: 'p3', name: 'Minimalist Chronograph Watch', category: 'accessories', price: 249, rating: 4.6, reviews: 312, image: '⌚', badge: '', desc: 'Swiss-made automatic movement, sapphire crystal, stainless steel case, and genuine leather strap.', featured: true },
  { id: 'p4', name: 'Organic Cotton Casual Blazer', category: 'clothing', price: 159, rating: 4.5, reviews: 89, image: '🧥', badge: 'new', desc: 'Sustainable organic cotton blazer with linen lining, perfect for smart casual occasions.', featured: true },
  { id: 'p5', name: 'Smart Home Speaker System', category: 'electronics', price: 349, rating: 4.9, reviews: 442, image: '🔊', badge: 'best', desc: 'Multi-room wireless speaker system with voice control, room calibration, and hi-res audio support.', featured: true, newest: true },
  { id: 'p6', name: 'Italian Leather Chelsea Boots', category: 'clothing', price: 285, rating: 4.7, reviews: 178, image: '👢', badge: '', desc: 'Handcrafted Italian leather Chelsea boots with elastic side panels and leather sole.', featured: true },
  { id: 'p7', name: 'Scented Soy Candle Collection', category: 'home', price: 45, rating: 4.4, reviews: 523, image: '🕯️', badge: '', desc: 'Set of three hand-poured soy candles with essential oil blends: lavender, sandalwood, and citrus.', originalPrice: 55 },
  { id: 'p8', name: 'Premium Bamboo Cutting Board', category: 'home', price: 38, rating: 4.3, reviews: 267,    image: '🥟', badge: '', desc: 'Organic bamboo cutting board with juice groove, easy-grip handles, and antimicrobial surface.', originalPrice: 48 },
  { id: 'p9', name: 'Ultra-Light Running Shoes', category: 'clothing', price: 129, rating: 4.6, reviews: 891, image: '👟', badge: 'sale', desc: 'Carbon-plate running shoes with responsive foam cushioning and breathable knit upper.', originalPrice: 169 },
  { id: 'p10', name: 'Leather Travel Passport Wallet', category: 'accessories', price: 68, rating: 4.5, reviews: 345, image: '👛', badge: '', desc: 'Slim RFID-blocking passport wallet with multiple card slots and a global SIM card pocket.', featured: true },
  { id: 'p11', name: 'Professional Chef Knife Set', category: 'home', price: 159, rating: 4.8, reviews: 234, image: '🔪', badge: '', desc: 'German stainless steel knife set with ergonomic handles, including chef, bread, utility, and paring knives.', featured: true },
  { id: 'p12', name: 'Wireless Charging Pad', category: 'electronics', price: 39, rating: 4.2, reviews: 678, image: '🔋', badge: '', desc: 'Fast wireless charger compatible with all Qi devices, with LED indicator and non-slip surface.' },
  { id: 'p13', name: 'Merino Wool Cashmere Sweater', category: 'clothing', price: 195, rating: 4.7, reviews: 156, image: '🧶', badge: 'new', desc: 'Ultra-soft merino wool and cashmere blend sweater with ribbed cuffs and hem.', featured: true, newest: true },
  { id: 'p14', name: 'Bluetooth Portable Speaker', category: 'electronics', price: 79, rating: 4.4, reviews: 445, image: '📻', badge: '', desc: 'Waterproof portable speaker with 360° sound, 20-hour battery, and built-in microphone.' },
  { id: 'p15', name: 'Handcrafted Ceramic Mug Set', category: 'home', price: 42, rating: 4.6, reviews: 312, image: '☕', badge: '', desc: 'Set of 4 hand-thrown ceramic mugs with reactive glaze in earthy tones.', featured: true },
  { id: 'p16', name: 'Silk Skinny Scarf', category: 'accessories', price: 55, rating: 4.3, reviews: 167, image: '🧣', badge: 'sale', desc: 'Luxurious mulberry silk scarf with hand-rolled edges and abstract botanical print.', originalPrice: 75 },
  { id: 'p17', name: 'Slim Leather Card Holder', category: 'accessories', price: 45, rating: 4.4, reviews: 289, image: '💳', badge: '', desc: 'Minimalist RFID-blocking card holder crafted from vegetable-tanned Italian leather.' },
  { id: 'p18', name: 'Portable Espresso Maker', category: 'electronics', price: 89, rating: 4.5, reviews: 198, image: '☕', badge: '', desc: 'Manual espresso maker for true espresso anywhere — no batteries or electricity needed.' },
];

const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '💻', color: '#2C4A7C' },
  { id: 'clothing', name: 'Clothing', icon: '👔', color: '#E86A4A' },
  { id: 'home', name: 'Home & Decor', icon: '🏠', color: '#4A7C6A' },
  { id: 'accessories', name: 'Accessories', icon: '💎', color: '#1A2A4A' },
];

// ─── STATE ─────────────────────────────────

const state = {
  currentPage: 'home',
  cart: [],
  wishlist: [],
  currentCategory: 'all',
  currentRating: 'all',
  priceMin: 0,
  priceMax: 500,
  sortBy: 'featured',
  searchQuery: '',
  testimonialIndex: 0,
  checkout: {
    step: 1,
    shipping: { name: '', email: '', address: '', city: '', zip: '', country: 'United States', phone: '' },
    payment: { method: 'card', cardNumber: '', expiry: '', cvc: '' },
  },
};

// ─── DOM REFS ──────────────────────────────

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

const DOM = {};

function cacheDOM() {
  DOM.navbar = $('#navbar');
  DOM.navToggle = $('#navToggle');
  DOM.navLinks = $('#navLinks');
  DOM.pages = $$('.page');
  DOM.navLinkEls = $$('.nav-link');
  DOM.searchInput = $('#searchInput');
  DOM.searchClear = $('#searchClear');

  // Cart sidebar
  DOM.cartBtn = $('#cartBtn');
  DOM.cartSidebar = $('#cartSidebar');
  DOM.cartOverlay = $('#cartOverlay');
  DOM.cartClose = $('#cartClose');
  DOM.cartBody = $('#cartBody');
  DOM.cartFooter = $('#cartFooter');
  DOM.cartBadge = $('#cartBadge');
  DOM.navCartBadge = $('#navCartBadge');
  DOM.cartTotal = $('#cartTotal');
  DOM.checkoutBtn = $('#checkoutBtn');

  // Wishlist
  DOM.wishlistBtn = $('#wishlistBtn');
  DOM.wishlistBadge = $('#wishlistBadge');

  // Home
  DOM.categoriesGrid = $('#categoriesGrid');
  DOM.featuredGrid = $('#featuredGrid');

  // Shop
  DOM.shopGrid = $('#shopGrid');
  DOM.productCount = $('#productCount');
  DOM.sortSelect = $('#sortSelect');
  DOM.categoryFilters = $('#categoryFilters');
  DOM.priceMin = $('#priceMin');
  DOM.priceMax = $('#priceMax');
  DOM.priceSliderMin = $('#priceSliderMin');
  DOM.priceSliderMax = $('#priceSliderMax');
  DOM.priceSliderRange = $('#priceSliderRange');
  DOM.clearFilters = $('#clearFilters');
  DOM.ratingFilters = $$('.rating-filters .filter-btn');

  // Wishlist page
  DOM.wishlistContent = $('#wishlistContent');

  // Cart page
  DOM.cartPageLayout = $('#cartPageLayout');

  // Checkout fields
  DOM.shipName = $('#shipName');
  DOM.shipEmail = $('#shipEmail');
  DOM.shipAddress = $('#shipAddress');
  DOM.shipCity = $('#shipCity');
  DOM.shipZip = $('#shipZip');
  DOM.shipCountry = $('#shipCountry');
  DOM.shipPhone = $('#shipPhone');
  DOM.cardNumber = $('#cardNumber');
  DOM.cardExpiry = $('#cardExpiry');
  DOM.cardCvc = $('#cardCvc');
  DOM.cardDetails = $('#cardDetails');

  // Checkout
  DOM.checkoutForm = $('#checkoutForm');
  DOM.chSteps = $$('.ch-step');
  DOM.chConnectors = $$('.ch-step-connector');
  DOM.chFormSteps = $$('.ch-form-step');
  DOM.chStep1Next = $('#chStep1Next');
  DOM.chStep2Back = $('#chStep2Back');
  DOM.chStep2Next = $('#chStep2Next');
  DOM.chStep3Back = $('#chStep3Back');
  DOM.orderDetails = $('#orderDetails');
  DOM.orderTotal = $('#orderTotal');
  DOM.csItems = $('#csItems');
  DOM.csSubtotal = $('#csSubtotal');
  DOM.csShipping = $('#csShipping');
  DOM.csTax = $('#csTax');
  DOM.csTotal = $('#csTotal');

  // Modal
  DOM.productModal = $('#productModal');
  DOM.modalClose = $('#modalClose');
  DOM.modalProduct = $('#modalProduct');

  // Toast
  DOM.toastContainer = $('#toastContainer');

  // Newsletter
  DOM.newsletterForm = $('#newsletterForm');
}

cacheDOM();

// ─── UTILITY ───────────────────────────────

function generateId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

function getFromStorage(key, def) {
  try { return JSON.parse(localStorage.getItem(key)) || def; }
  catch { return def; }
}

function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function formatPrice(p) { return `$${p.toFixed(2)}`; }

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

function setLoading(btn, loading) {
  if (loading) btn.classList.add('loading');
  else btn.classList.remove('loading');
}

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

// ─── TOAST ─────────────────────────────────

function showToast(message, type = 'success') {
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${escapeHtml(message)}`;
  DOM.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-out');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ─── NAVIGATION ────────────────────────────

function navigateTo(page) {
  if (page === state.currentPage && page !== 'shop') return;
  state.currentPage = page;

  DOM.pages.forEach(p => p.classList.remove('active'));
  const target = $(`#page-${page}`);
  if (target) {
    target.classList.add('active');
    target.style.animation = 'none';
    void target.offsetHeight;
    target.style.animation = '';
  }

  // Update nav links
  DOM.navLinkEls.forEach(link => {
    const isActive = link.dataset.page === page;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  // Close mobile nav
  DOM.navLinks.classList.remove('open');
  DOM.navToggle.classList.remove('active');
  DOM.navToggle.setAttribute('aria-expanded', 'false');

  // Close cart sidebar
  closeCart();

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Init page content
  if (page === 'home') initHome();
  if (page === 'shop') renderShop();
  if (page === 'wishlist') renderWishlist();
  if (page === 'cart') renderCartPage();
  if (page === 'checkout') initCheckout();

  setTimeout(checkAOS, 400);
}

// Bind nav links
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-page]');
  if (link && !link.closest('.nav-link') && !link.closest('.nav-action-btn')) {
    e.preventDefault();
    navigateTo(link.dataset.page);
  }
});

// Nav link events
$$('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

// Mobile toggle
DOM.navToggle.addEventListener('click', () => {
  const open = DOM.navLinks.classList.toggle('open');
  DOM.navToggle.classList.toggle('active');
  DOM.navToggle.setAttribute('aria-expanded', open);
});

document.addEventListener('click', (e) => {
  if (DOM.navLinks.classList.contains('open') &&
      !DOM.navLinks.contains(e.target) &&
      !DOM.navToggle.contains(e.target)) {
    DOM.navLinks.classList.remove('open');
    DOM.navToggle.classList.remove('active');
  }
});

// Navbar scroll
window.addEventListener('scroll', () => {
  DOM.navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── CART ──────────────────────────────────

function loadCart() {
  state.cart = getFromStorage('luxe_cart', []);
  updateCartUI();
}

function saveCart() {
  saveToStorage('luxe_cart', state.cart);
  updateCartUI();
}

function addToCart(productId, qty = 1) {
  const existing = state.cart.find(i => i.productId === productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    state.cart.push({ productId, quantity: qty });
  }
  saveCart();
  showToast('Added to cart!', 'success');
  renderCartSidebar();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.productId !== productId);
  saveCart();
  renderCartSidebar();
  if (state.currentPage === 'cart') renderCartPage();
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(i => i.productId === productId);
  if (!item) return;
  item.quantity = clamp(item.quantity + delta, 1, 99);
  if (item.quantity <= 0) removeFromCart(productId);
  else {
    saveCart();
    renderCartSidebar();
    if (state.currentPage === 'cart') renderCartPage();
  }
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartUI() {
  const count = getCartCount();
  DOM.cartBadge.textContent = count;
  DOM.navCartBadge.textContent = count;
  DOM.navCartBadge.style.display = count > 0 ? 'inline-flex' : 'none';
  if (count === 0) {
    DOM.cartSidebar.classList.remove('active');
    DOM.cartOverlay.classList.remove('active');
  }
}

// Cart sidebar
function openCart() {
  renderCartSidebar();
  DOM.cartOverlay.classList.add('active');
  DOM.cartSidebar.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  DOM.cartOverlay.classList.remove('active');
  DOM.cartSidebar.classList.remove('active');
  document.body.style.overflow = '';
}

DOM.cartBtn.addEventListener('click', openCart);
DOM.cartOverlay.addEventListener('click', closeCart);
DOM.cartClose.addEventListener('click', closeCart);

function renderCartSidebar() {
  if (!state.cart.length) {
    DOM.cartBody.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Your cart is empty</p>
        <a href="#" class="btn btn-primary" data-page="shop">Start Shopping</a>
      </div>`;
    DOM.cartFooter.style.display = 'none';
    return;
  }
  DOM.cartFooter.style.display = 'block';

  DOM.cartBody.innerHTML = state.cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    if (!product) return '';
    const grad = CATEGORIES.find(c => c.id === product.category)?.color || '#1A2A4A';
    return `<div class="cart-item">
      <div class="cart-item-img" style="background:${grad}15">${product.image}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${escapeHtml(product.name)}</div>
        <div class="cart-item-price">${formatPrice(product.price)}</div>
        <div class="cart-item-actions">
          <div class="cart-qty">
            <button onclick="updateCartQty('${product.id}', -1)"><i class="fas fa-minus"></i></button>
            <span>${item.quantity}</span>
            <button onclick="updateCartQty('${product.id}', 1)"><i class="fas fa-plus"></i></button>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart('${product.id}')"><i class="fas fa-trash-alt"></i></button>
        </div>
      </div>
    </div>`;
  }).join('');

  DOM.cartTotal.textContent = formatPrice(getCartTotal());
}

DOM.checkoutBtn.addEventListener('click', () => {
  if (!state.cart.length) { showToast('Your cart is empty!', 'warning'); return; }
  closeCart();
  navigateTo('checkout');
});

// ─── WISHLIST ──────────────────────────────

function loadWishlist() {
  state.wishlist = getFromStorage('luxe_wishlist', []);
  updateWishlistUI();
}

function saveWishlist() {
  saveToStorage('luxe_wishlist', state.wishlist);
  updateWishlistUI();
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    saveWishlist();
    showToast('Removed from wishlist', 'info');
  } else {
    state.wishlist.push(productId);
    saveWishlist();
    showToast('Added to wishlist!', 'success');
  }
  // Re-render current view
  if (state.currentPage === 'home') renderFeatured();
  if (state.currentPage === 'shop') renderProducts(DOM.shopGrid, getFilteredProducts());
  if (state.currentPage === 'wishlist') renderWishlist();
}

function updateWishlistUI() {
  DOM.wishlistBadge.textContent = state.wishlist.length;
  DOM.wishlistBadge.style.display = state.wishlist.length > 0 ? 'flex' : 'none';
}

// Wishlist nav
DOM.wishlistBtn.addEventListener('click', () => navigateTo('wishlist'));

function renderWishlist() {
  const items = state.wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  if (!items.length) {
    DOM.wishlistContent.innerHTML = `
      <div class="wishlist-empty">
        <i class="fas fa-heart"></i>
        <h3>Your wishlist is empty</h3>
        <p>Save items you love by tapping the heart icon.</p>
        <a href="#" class="btn btn-primary" data-page="shop">Explore Products</a>
      </div>`;
    return;
  }
  DOM.wishlistContent.innerHTML = `<div class="product-grid">${items.map(p => renderProductCard(p)).join('')}</div>`;
  setTimeout(checkAOS, 50);
}

// ─── PRODUCT RENDERING ─────────────────────

function renderProductCard(product) {
  const inWishlist = state.wishlist.includes(product.id);
  const grad = CATEGORIES.find(c => c.id === product.category)?.color || '#1A2A4A';
  const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');
  const badgeMap = { new: '<span class="product-card-badge badge-new">New</span>', sale: '<span class="product-card-badge badge-sale">Sale</span>', best: '<span class="product-card-badge badge-best">Best Seller</span>' };
  const badge = badgeMap[product.badge] || '';
  const hasSale = product.originalPrice;

  return `<div class="product-card" data-aos="fade-up">
    <div class="product-card-img" style="background:${grad}12" onclick="quickView('${product.id}')">
      ${product.image}
      ${badge}
      <button class="product-card-wishlist ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation();toggleWishlist('${product.id}')" aria-label="${inWishlist ? 'Remove from' : 'Add to'} wishlist">
        <i class="fa${inWishlist ? 's' : 'r'} fa-heart"></i>
      </button>
    </div>
    <div class="product-card-body">
      <div class="product-card-category">${product.category}</div>
      <h3>${escapeHtml(product.name)}</h3>
      <div class="product-card-rating">
        <span class="product-card-stars">${stars}</span>
        <span class="product-card-reviews">(${product.reviews})</span>
      </div>
      <div class="product-card-footer">
        <div class="product-card-price">
          ${hasSale ? `<span class="original">${formatPrice(product.originalPrice)}</span>` : ''}
          ${formatPrice(product.price)}
        </div>
        <button class="product-card-add ${state.cart.find(i => i.productId === product.id) ? 'added' : ''}" onclick="addToCart('${product.id}')" aria-label="Add to cart">
          <i class="fas fa-${state.cart.find(i => i.productId === product.id) ? 'check' : 'plus'}"></i>
        </button>
      </div>
    </div>
  </div>`;
}

function renderProducts(container, products) {
  if (!products.length) {
    container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-muted)">
      <i class="fas fa-search" style="font-size:36px;margin-bottom:12px;display:block"></i>
      <p>No products match your criteria. Try adjusting the filters.</p></div>`;
    return;
  }
  container.innerHTML = products.map(p => renderProductCard(p)).join('');
  setTimeout(checkAOS, 50);
}

// ─── HOME ──────────────────────────────────

function initHome() {
  renderCategories();
  renderFeatured();
}

function renderCategories() {
  DOM.categoriesGrid.innerHTML = CATEGORIES.map(c => `
    <div class="category-card" onclick="state.currentCategory='${c.id}';navigateTo('shop')" data-aos="fade-up">
      <span class="category-icon">${c.icon}</span>
      <h4>${c.name}</h4>
      <span>${PRODUCTS.filter(p => p.category === c.id).length} items</span>
    </div>
  `).join('');
}

function renderFeatured() {
  const featured = PRODUCTS.filter(p => p.featured);
  renderProducts(DOM.featuredGrid, featured);
}

// ─── SHOP ──────────────────────────────────

function getFilteredProducts() {
  let products = [...PRODUCTS];

  // Category filter
  if (state.currentCategory !== 'all') {
    products = products.filter(p => p.category === state.currentCategory);
  }

  // Rating filter
  if (state.currentRating !== 'all') {
    products = products.filter(p => p.rating >= parseFloat(state.currentRating));
  }

  // Price filter
  products = products.filter(p => p.price >= state.priceMin && p.price <= state.priceMax);

  // Search
  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase().trim();
    products = products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  }

  // Sort
  switch (state.sortBy) {
    case 'price-asc': products.sort((a, b) => a.price - b.price); break;
    case 'price-desc': products.sort((a, b) => b.price - a.price); break;
    case 'rating': products.sort((a, b) => b.rating - a.rating); break;
    case 'newest': products.sort((a, b) => (b.newest ? 1 : 0) - (a.newest ? 1 : 0)); break;
    default: products.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  return products;
}

function renderShop() {
  const products = getFilteredProducts();
  DOM.productCount.textContent = `Showing ${products.length} product${products.length !== 1 ? 's' : ''}`;
  renderProducts(DOM.shopGrid, products);
  // Sync filter buttons with current state
  $$('.filter-btn', DOM.categoryFilters).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === state.currentCategory);
  });
}

function filterByCategory(cat) {
  state.currentCategory = cat;
  // Update filter buttons
  $$('.filter-btn', DOM.categoryFilters).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === cat);
  });
  renderShop();
}

// Category filters
function initCategoryFilters() {
  DOM.categoryFilters.innerHTML = '<button class="filter-btn active" data-filter="all">All</button>' +
    CATEGORIES.map(c => `<button class="filter-btn" data-filter="${c.id}">${c.name}</button>`).join('');

  DOM.categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    $$('.filter-btn', DOM.categoryFilters).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.currentCategory = btn.dataset.filter;
    renderShop();
  });
}

// Rating filters
DOM.ratingFilters?.forEach(btn => {
  btn.addEventListener('click', () => {
    DOM.ratingFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.currentRating = btn.dataset.rating;
    renderShop();
  });
});

// Price range
function updatePriceRangeHighlight() {
  const min = state.priceMin;
  const max = state.priceMax;
  const pctMin = (min / 500) * 100;
  const pctMax = (max / 500) * 100;
  if (DOM.priceSliderRange) {
    DOM.priceSliderRange.style.left = pctMin + '%';
    DOM.priceSliderRange.style.width = (pctMax - pctMin) + '%';
  }
}

function initPriceFilters() {
  DOM.priceMin.addEventListener('input', () => {
    let val = parseFloat(DOM.priceMin.value) || 0;
    val = clamp(val, 0, state.priceMax);
    state.priceMin = val;
    DOM.priceSliderMin.value = val;
    DOM.priceMin.value = val || '';
    updatePriceRangeHighlight();
    renderShop();
  });

  DOM.priceMax.addEventListener('input', () => {
    let val = parseFloat(DOM.priceMax.value) || 500;
    val = clamp(val, state.priceMin, 500);
    state.priceMax = val;
    DOM.priceSliderMax.value = val;
    DOM.priceMax.value = val || '';
    updatePriceRangeHighlight();
    renderShop();
  });

  DOM.priceSliderMin.addEventListener('input', () => {
    let val = parseInt(DOM.priceSliderMin.value);
    if (val > state.priceMax) {
      val = state.priceMax;
      DOM.priceSliderMin.value = val;
    }
    state.priceMin = val;
    DOM.priceMin.value = val || '';
    updatePriceRangeHighlight();
    renderShop();
  });

  DOM.priceSliderMax.addEventListener('input', () => {
    let val = parseInt(DOM.priceSliderMax.value);
    if (val < state.priceMin) {
      val = state.priceMin;
      DOM.priceSliderMax.value = val;
    }
    state.priceMax = val;
    DOM.priceMax.value = val || '';
    updatePriceRangeHighlight();
    renderShop();
  });

  // Initialize highlight on first render
  updatePriceRangeHighlight();
}

// Sort
DOM.sortSelect?.addEventListener('change', () => {
  state.sortBy = DOM.sortSelect.value;
  renderShop();
});

// Clear filters
DOM.clearFilters?.addEventListener('click', () => {
  state.currentCategory = 'all';
  state.currentRating = 'all';
  state.priceMin = 0;
  state.priceMax = 500;
  state.searchQuery = '';
  state.sortBy = 'featured';

  DOM.priceMin.value = '';
  DOM.priceMax.value = '';
  DOM.priceSliderMin.value = 0;
  DOM.priceSliderMax.value = 500;
  DOM.searchInput.value = '';
  DOM.searchClear.classList.remove('visible');
  DOM.sortSelect.value = 'featured';

  // Reset buttons
  $$('.filter-btn', DOM.categoryFilters).forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
  DOM.ratingFilters?.forEach(b => b.classList.toggle('active', b.dataset.rating === 'all'));

  updatePriceRangeHighlight();

  renderShop();
});

// ─── SEARCH ────────────────────────────────

DOM.searchInput?.addEventListener('input', () => {
  state.searchQuery = DOM.searchInput.value;
  DOM.searchClear.classList.toggle('visible', state.searchQuery.length > 0);
  if (state.currentPage === 'shop') renderShop();
});

DOM.searchClear?.addEventListener('click', () => {
  DOM.searchInput.value = '';
  state.searchQuery = '';
  DOM.searchClear.classList.remove('visible');
  DOM.searchInput.focus();
  if (state.currentPage === 'shop') renderShop();
});

// ─── QUICK VIEW MODAL ─────────────────────

function quickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const inWishlist = state.wishlist.includes(product.id);
  const inCart = state.cart.find(i => i.productId === product.id);
  const grad = CATEGORIES.find(c => c.id === product.category)?.color || '#1A2A4A';
  const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 >= 0.5 ? '½' : '');

  DOM.modalProduct.innerHTML = `
    <div class="modal-product-img" style="background:${grad}12">${product.image}</div>
    <div>
      <div class="mp-rating">
        <span class="mp-stars">${stars}</span>
        <span style="font-size:13px;color:var(--text-muted)">${product.rating} (${product.reviews} reviews)</span>
      </div>
      <h2>${escapeHtml(product.name)}</h2>
      <div class="mp-price">${formatPrice(product.price)}</div>
      <p class="mp-desc">${escapeHtml(product.desc)}</p>
      <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
        <span style="font-size:12px;padding:4px 12px;border-radius:100px;background:${grad}15;color:${grad};font-weight:500">${product.category}</span>
      </div>
      <div style="display:flex;gap:10px">
        <button class="btn btn-primary" onclick="closeModal();addToCart('${product.id}')" style="flex:1">
          <i class="fas fa-${inCart ? 'check' : 'shopping-bag'}"></i> ${inCart ? 'Already in Cart' : 'Add to Cart'}
        </button>
        <button class="btn btn-outline" onclick="toggleWishlist('${product.id}');closeModal()" style="flex:0">
          <i class="fa${inWishlist ? 's' : 'r'} fa-heart"></i>
        </button>
      </div>
    </div>
  `;
  openModal();
}

let lastFocusedModal = null;

function focusTrapModal(e) {
  const focusable = DOM.productModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    last.focus();
    e.preventDefault();
  } else if (!e.shiftKey && document.activeElement === last) {
    first.focus();
    e.preventDefault();
  }
}

function closeModal() {
  DOM.productModal.classList.remove('active');
  DOM.productModal.removeEventListener('keydown', focusTrapModal);
  if (lastFocusedModal) {
    lastFocusedModal.focus();
    lastFocusedModal = null;
  }
}

DOM.modalClose?.addEventListener('click', closeModal);
DOM.productModal?.addEventListener('click', (e) => {
  if (e.target === DOM.productModal) closeModal();
});

// Global Escape key for modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && DOM.productModal?.classList.contains('active')) {
    closeModal();
  }
});

function openModal() {
  DOM.productModal.classList.add('active');
  lastFocusedModal = document.activeElement;
  setTimeout(() => DOM.modalClose?.focus(), 50);
  DOM.productModal.addEventListener('keydown', focusTrapModal);
}

// ─── CART PAGE ─────────────────────────────

function renderCartPage() {
  if (!state.cart.length) {
    DOM.cartPageLayout.innerHTML = `
      <div class="cart-page-empty">
        <i class="fas fa-shopping-bag"></i>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="#" class="btn btn-primary" data-page="shop">Start Shopping</a>
      </div>`;
    return;
  }

  const total = getCartTotal();
  DOM.cartPageLayout.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 320px;gap:32px">
      <div>
        ${state.cart.map(item => {
          const p = PRODUCTS.find(pr => pr.id === item.productId);
          if (!p) return '';
          const grad = CATEGORIES.find(c => c.id === p.category)?.color || '#1A2A4A';
          return `<div style="display:flex;gap:16px;padding:20px;background:var(--surface);border-radius:var(--radius-md);border:1px solid var(--border-light);margin-bottom:12px">
            <div style="width:80px;height:80px;border-radius:var(--radius-sm);background:${grad}12;display:flex;align-items:center;justify-content:center;font-size:36px;flex-shrink:0">${p.image}</div>
            <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between">
              <div>
                <h4 style="font-family:var(--font-body);font-size:16px;font-weight:600">${escapeHtml(p.name)}</h4>
                <span style="color:var(--primary);font-weight:600">${formatPrice(p.price)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:12px">
                <div class="cart-qty">
                  <button onclick="updateCartQty('${p.id}', -1)"><i class="fas fa-minus"></i></button>
                  <span>${item.quantity}</span>
                  <button onclick="updateCartQty('${p.id}', 1)"><i class="fas fa-plus"></i></button>
                </div>
                <span style="font-weight:600;color:var(--primary)">${formatPrice(p.price * item.quantity)}</span>
                <button onclick="removeFromCart('${p.id}')" style="margin-left:auto;color:var(--danger);opacity:0.6;font-size:14px;transition:var(--transition-base)" onmouseover="this.style.opacity=1" onmouseout="this.style.opacity=0.6"><i class="fas fa-trash-alt"></i></button>
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
      <div style="background:var(--surface);border-radius:var(--radius-lg);padding:28px;border:1px solid var(--border-light);position:sticky;top:90px;align-self:start">
        <h4 style="font-family:var(--font-body);font-size:16px;font-weight:700;padding-bottom:16px;border-bottom:1px solid var(--border-light);margin-bottom:16px">Order Summary</h4>
        <div style="display:flex;justify-content:space-between;padding:8px 0;font-size:14px;color:var(--text-light)"><span>Subtotal</span><span>${formatPrice(total)}</span></div>
        <div style="display:flex;justify-content:space-between;padding:8px 0;font-size:14px;color:var(--text-light)"><span>Shipping</span><span>Free</span></div>
        <div style="display:flex;justify-content:space-between;padding:8px 0;font-size:14px;color:var(--text-light)"><span>Tax</span><span>${formatPrice(total * 0.08)}</span></div>
        <div style="display:flex;justify-content:space-between;padding:16px 0;margin-top:8px;border-top:1px solid var(--border);font-size:18px;font-weight:700">
          <span>Total</span>
          <span style="font-family:var(--font-heading);color:var(--primary)">${formatPrice(total + total * 0.08)}</span>
        </div>
        <button class="btn btn-primary btn-full" onclick="closeCart();navigateTo('checkout')" style="margin-top:16px">
          <i class="fas fa-lock"></i> Proceed to Checkout
        </button>
      </div>
    </div>`;
}

// ─── CHECKOUT ──────────────────────────────

function initCheckout() {
  if (!state.cart.length) {
    navigateTo('shop');
    showToast('Your cart is empty!', 'warning');
    return;
  }
  state.checkout.step = 1;
  goToCheckoutStep(1);
  updateCheckoutSummary();
}

function goToCheckoutStep(step) {
  state.checkout.step = step;

  DOM.chFormSteps.forEach(s => s.classList.remove('active'));
  const target = $(`#chStep${step}`);
  if (target) target.classList.add('active');

  DOM.chSteps.forEach((s, i) => {
    const num = i + 1;
    s.classList.toggle('active', num === step);
    s.classList.toggle('completed', num < step);
  });

  DOM.chConnectors.forEach((c, i) => {
    c.classList.toggle('completed', i + 1 < step);
  });
}

function validateCheckoutStep(step) {
  if (step === 1) {
    const fields = ['shipName', 'shipEmail', 'shipAddress', 'shipCity', 'shipZip', 'shipPhone'];
    for (const id of fields) {
      const el = $(`#${id}`);
      if (!el.value.trim()) {
        el.classList.add('error');
        el.focus();
        setTimeout(() => el.classList.remove('error'), 2000);
        showToast('Please fill in all shipping fields.', 'error');
        return false;
      }
      el.classList.remove('error');
    }
    if (!DOM.shipEmail.value.includes('@')) {
      showToast('Please enter a valid email.', 'error');
      DOM.shipEmail.focus();
      return false;
    }
  }
  if (step === 2) {
    const method = $('input[name="payment"]:checked');
    if (!method) { showToast('Please select a payment method.', 'error'); return false; }
    state.checkout.payment.method = method.value;

    if (method.value === 'card') {
      if (DOM.cardNumber.value.replace(/\s/g, '').length < 13) {
        showToast('Please enter a valid card number.', 'error');
        DOM.cardNumber.focus();
        return false;
      }
      if (DOM.cardExpiry.value.length < 4) {
        showToast('Please enter a valid expiry date.', 'error');
        DOM.cardExpiry.focus();
        return false;
      }
      if (DOM.cardCvc.value.length < 3) {
        showToast('Please enter a valid CVC.', 'error');
        DOM.cardCvc.focus();
        return false;
      }
    }
  }
  return true;
}

function updateCheckoutSummary() {
  const total = getCartTotal();
  const tax = total * 0.08;

  DOM.csItems.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.productId);
    if (!p) return '';
    return `<div class="cs-item"><span>${escapeHtml(p.name)} × ${item.quantity}</span><span>${formatPrice(p.price * item.quantity)}</span></div>`;
  }).join('');

  DOM.csSubtotal.textContent = formatPrice(total);
  DOM.csShipping.textContent = total > 0 ? 'Free' : '$0.00';
  DOM.csTax.textContent = formatPrice(tax);
  DOM.csTotal.textContent = formatPrice(total + tax);

  // Order details
  const ship = state.checkout.shipping;
  DOM.orderDetails.innerHTML = `
    <div class="od-row"><span class="od-label">Shipping to</span><span class="od-value">${escapeHtml(ship.name || DOM.shipName?.value || '—')}</span></div>
    <div class="od-row"><span class="od-label">Address</span><span class="od-value">${escapeHtml(ship.address || DOM.shipAddress?.value || '—')}</span></div>
    <div class="od-row"><span class="od-label">Items</span><span class="od-value">${getCartCount()} items</span></div>
    <div class="od-row"><span class="od-label">Payment</span><span class="od-value">${state.checkout.payment.method === 'card' ? 'Credit Card' : state.checkout.payment.method === 'paypal' ? 'PayPal' : 'Apple Pay'}</span></div>
  `;
  DOM.orderTotal.textContent = formatPrice(total + tax);
}

// Checkout step navigation
DOM.chStep1Next.addEventListener('click', () => {
  if (validateCheckoutStep(1)) {
    state.checkout.shipping = {
      name: DOM.shipName.value,
      email: DOM.shipEmail.value,
      address: DOM.shipAddress.value,
      city: DOM.shipCity.value,
      zip: DOM.shipZip.value,
      country: DOM.shipCountry.value,
      phone: DOM.shipPhone.value,
    };
    updateCheckoutSummary();
    goToCheckoutStep(2);
  }
});

DOM.chStep2Back.addEventListener('click', () => goToCheckoutStep(1));

DOM.chStep2Next.addEventListener('click', () => {
  if (validateCheckoutStep(2)) {
    updateCheckoutSummary();
    goToCheckoutStep(3);
  }
});

DOM.chStep3Back.addEventListener('click', () => goToCheckoutStep(2));

// Card formatting
DOM.cardNumber?.addEventListener('input', function() {
  let val = this.value.replace(/\D/g, '').slice(0, 16);
  this.value = val.replace(/(.{4})/g, '$1 ').trim();
});

DOM.cardExpiry?.addEventListener('input', function() {
  let val = this.value.replace(/\D/g, '').slice(0, 4);
  if (val.length >= 3) this.value = val.slice(0, 2) + '/' + val.slice(2);
  else this.value = val;
});

DOM.cardCvc?.addEventListener('input', function() {
  this.value = this.value.replace(/\D/g, '').slice(0, 4);
});

// Payment method toggle
$$('.payment-method input').forEach(input => {
  input.addEventListener('change', () => {
    $$('.payment-method').forEach(m => m.classList.toggle('active', m.querySelector('input').checked));
    DOM.cardDetails.style.display = input.value === 'card' ? 'block' : 'none';
  });
});

// Form submit
DOM.checkoutForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = $('button[type="submit"]', DOM.checkoutForm);
  setLoading(btn, true);

  setTimeout(() => {
    setLoading(btn, false);
    showToast('🎉 Order placed successfully! Thank you for your purchase.', 'success');

    // Clear cart
    state.cart = [];
    saveCart();
    renderCartSidebar();

    // Reset checkout
    DOM.checkoutForm.reset();
    DOM.shipName.value = '';
    DOM.shipEmail.value = '';
    DOM.shipAddress.value = '';
    DOM.shipCity.value = '';
    DOM.shipZip.value = '';
    DOM.shipPhone.value = '';
    DOM.cardNumber.value = '';
    DOM.cardExpiry.value = '';
    DOM.cardCvc.value = '';

    navigateTo('home');
  }, 2000);
});

// ─── NEWSLETTER ────────────────────────────

DOM.newsletterForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('input[type="email"]', DOM.newsletterForm);
  if (input.value.trim() && input.value.includes('@')) {
    showToast('🎉 Subscribed! Welcome to the Luxe & Co. family.', 'success');
    input.value = '';
  } else {
    showToast('Please enter a valid email address.', 'error');
  }
});

// ─── SCROLL ANIMATIONS ─────────────────────

function checkAOS() {
  $$('[data-aos]').forEach(el => {
    const rect = el.getBoundingClientRect();
    const threshold = window.innerHeight * 0.88;
    if (rect.top < threshold && rect.bottom > 0) {
      el.classList.add('aos-animate');
    }
  });
}

window.addEventListener('scroll', checkAOS);
window.addEventListener('resize', checkAOS);

// ─── INIT ──────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  loadWishlist();
  initCategoryFilters();
  initPriceFilters();
  navigateTo('home');

  // Quick AOS checks
  setTimeout(checkAOS, 200);
  setTimeout(checkAOS, 600);
});
