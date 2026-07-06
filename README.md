<div align="center">
  <br/>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/Status-Complete-success?style=for-the-badge" alt="Status"/>
  <br/>
  <br/>
  <h1>🛍️ Luxe & Co.</h1>
  <h3>Premium E-Commerce Experience</h3>
  <p>A fully interactive online shopping platform with product browsing, wishlist, cart management, multi-step checkout, and quick-view modals — all in vanilla HTML, CSS & JavaScript.</p>
  <br/>
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#project-structure">Structure</a> •
  <a href="#deployment">Deployment</a>
  <br/>
  <br/>
</div>

---

## ✨ Features

### 🏠 Home Page
- Animated hero with floating background shapes
- Category browsing cards with item counts
- Featured products grid with hover effects
- Promotional banner with discount code (LUXE20)
- Customer reviews section with star ratings
- Newsletter subscription form

### 🛒 Shop Page
- 18+ curated products across 4 categories
- Category filters with active state
- Dual-handle price range slider ($0–$500)
- Rating filters (All, ★★★★+, ★★★+, ★★+)
- Sort by: Featured, Price (Low/High), Rating, Newest
- Live product search with clear button
- Real-time product count display

### ❤️ Wishlist
- Heart toggle on any product card
- Dedicated wishlist page
- Badge counter on navbar icon
- Remove from wishlist with visual feedback
- Persistent via `localStorage`

### 🛍️ Shopping Cart
- Slide-out sidebar cart with backdrop blur
- Quantity controls (+/-) with stock limits
- Remove items individually
- Real-time total calculation
- Full cart page view
- Badge counter on cart icon (navbar + sidebar)
- Persistent via `localStorage`

### 💳 Multi-Step Checkout
- **Step 1:** Shipping information (name, email, address, city, ZIP, country, phone)
- **Step 2:** Payment method (Credit Card, PayPal, Apple Pay) with card number formatting
- **Step 3:** Order summary with shipping, tax, total
- Order summary sidebar with real-time pricing
- Form validation on all required fields

### 🔍 Quick-View Modal
- Click any product image for full details
- Product rating stars, price, description
- Add to cart / wishlist directly from modal
- Animated entrance with backdrop blur

### ♿ Accessibility
- Skip-to-content navigation
- `aria-current` on active nav links
- `:focus-visible` keyboard focus indicators
- `prefers-reduced-motion` support
- `aria-live` toast announcements
- `role="dialog" aria-modal="true"` on modals

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure with multiple page sections |
| **CSS3** | Custom properties, gradients, dual-range slider, glassmorphism |
| **JavaScript (Vanilla ES6)** | SPA routing, product filtering, cart/wishlist CRUD |
| **Google Fonts** | Playfair Display (headings) + Inter (body) |
| **Font Awesome 6** | Full icon set |

### Design System
- **Colors:** Navy (#1A2A4A), Coral (#E86A4A), Sage (#4A7C6A), Warm White (#F8F6F3)
- **Animations:** CSS transitions, animated shapes, modal entrance
- **Layout:** CSS Grid + Flexbox, sticky sidebar, responsive all sizes

---

## 📁 Project Structure

```
luxe-and-co/
├── README.md           # You are here
├── index.html          # All pages + cart sidebar + modals
├── style.css           # Complete design system
└── app.js              # All app logic
```

Zero dependencies. Zero build tools. Just open and go.

---

## 🚀 Getting Started

### Local Development
```bash
git clone https://github.com/phyoheinkyaw/luxe-and-co.git
cd luxe-and-co

# Open directly or use a server:
python -m http.server 8000
# → http://localhost:8000
```

### Deploy to GitHub Pages
```bash
cd luxe-and-co
git init && git add . && git commit -m "Initial commit: Luxe & Co."
git branch -M main
git remote add origin https://github.com/your-username/luxe-and-co.git
git push -u origin main
```

Enable **Settings → Pages** → `main` branch, `/ (root)` folder.

---

## 💾 Data Persistence

| Data | localStorage Key | Description |
|------|-----------------|-------------|
| Cart | `luxe_cart` | Items, quantities, prices |
| Wishlist | `luxe_wishlist` | Saved product IDs |

> Data is local per browser. Clearing `localStorage` will reset your cart and wishlist.

---

## 📱 Responsive Breakpoints

| Device | Key Changes |
|--------|-------------|
| < 480px | Single column products, stacked layouts |
| 480–768px | 2-column categories, hidden search bar |
| 768–1024px | Sidebar grid layout, adaptive |
| > 1024px | Full 3-column grids, sticky sidebar |

---

## 🏷️ Product Categories

| Category | Items | Price Range |
|----------|-------|-------------|
| Electronics | 5 | $49–$349 |
| Clothing | 5 | $38–$129 |
| Home & Decor | 4 | $39–$199 |
| Accessories | 4 | $49–$249 |

---

<div align="center">
  <br/>
  <p>Built with ❤️ using pure HTML, CSS & JavaScript</p>
  <p>
    <small>
      <a href="https://github.com/phyoheinkyaw">GitHub</a> •
      <a href="https://phyoheinkyaw.github.io/luxe-and-co/">Live Demo</a>
    </small>
  </p>
  <br/>
</div>
