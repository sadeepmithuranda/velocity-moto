# Velocity Moto — Frontend UI Development Template

Welcome to the frontend development workspace! This repository contains a standalone, decoupled React/Vite frontend for a motorcycle & scooter dealership site (structurally modeled on a Sri Lankan dealer site: hero banner, "find your ride" categories, product grid, product detail page, news, gallery, and an admin dashboard). It is completely isolated from any production backend and uses a **Mock API Router** to simulate network requests locally.

> Branding, copy, and imagery here are original — placeholder art is generated locally (see `scripts/`), not copied from any live site.

## ✨ Feature Set

Beyond the base catalog/admin scaffold, the following are wired up end-to-end
(UI + mock API routes, nothing is decorative-only):

- **Hero slideshow** — auto-advancing carousel of featured models with arrows,
  dots, and a "View Specs" link into the detail page (`src/components/HeroSlider.jsx`).
- **Wishlist** — heart icon on every card and the detail page, persisted to
  `localStorage`, with a live count badge in the header and a dedicated
  `/wishlist` page (`src/state/WishlistContext.jsx`).
- **Compare tool** — check up to 3 models from any product card; a floating
  compare bar appears, and `/compare` renders a full side-by-side spec table
  (`src/state/CompareContext.jsx`, `src/pages/Compare.jsx`).
- **EMI / loan calculator** — on every product detail page, an interactive
  down-payment slider and tenure selector call `POST /api/finance/estimate`
  in the mock router and show a live monthly installment estimate
  (`src/components/EmiCalculator.jsx`). The 14% rate is illustrative only.
- **Test ride booking** — "Book A Test Ride" opens a modal form that posts to
  `POST /api/test-rides` and confirms via a toast notification
  (`src/components/TestRideModal.jsx`).
- **Color variants** — selectable color swatches per model (mock data in
  `src/api/config.js`).
- **Recently viewed** — the last few models a visitor opened appear at the
  bottom of every product detail page, tracked via `localStorage`
  (`src/state/recentlyViewed.js`).
- **Toast notifications** — a shared toast system confirms wishlist, compare,
  test-ride, and newsletter actions (`src/state/ToastContext.jsx`).
- **Newsletter signup** — footer-area capture form posting to
  `POST /api/newsletter`.
- **Scroll-reveal motion** — category tiles, product cards, and news cards
  fade/slide into view on scroll (`src/components/Reveal.jsx`), respecting
  `prefers-reduced-motion`.
- **Back-to-top button** — appears after scrolling past the hero.
- **Contact bar** — hotline, WhatsApp, and email visible in a slim bar above
  the header and repeated in the footer.

## 🚀 Quick Setup & Launch

### 1. Prerequisites
- **Node.js**: v18 or higher recommended.
- **npm**: comes with Node.js.

### 2. Installation
```bash
npm install
```
*(No `.env` file needed — every API call is intercepted and mocked locally.)*

### 3. Start Development Server
```bash
npm run dev
```
- Open the local URL shown in the terminal (usually `http://localhost:5173`).
- Hot Module Replacement is enabled — edits reflect instantly.

---

## 🛠 Testing & Architecture

### Mock Data & API Interception
You **do not** need a live backend to develop the UI.
- All requests go through the `apiFetch(path, options)` utility — a drop-in replacement for `fetch`.
- Open `src/api/config.js` to see the **Mock API Router**. It intercepts calls like
  `GET /api/products`, `GET /api/categories`, `POST /api/auth/login`,
  `POST /api/finance/estimate`, `POST /api/test-rides`, `POST /api/newsletter`, etc.,
  and returns hardcoded JSON after a simulated delay.
- To change what the UI shows, edit `mockProducts`, `mockCategories`, or `mockNews` directly
  in `src/api/config.js`. The Admin Dashboard's create/edit/delete actions mutate this
  in-memory data too, so changes persist for the session (until you reload).

### Demo Admin Login
The `/login` page is pre-filled with mock credentials:
- Email: `admin@velocitymoto.lk`
- Password: `admin123`

Signing in unlocks `/admin`, a dashboard with an overview, a read-only categories table,
and a full products table with add / edit / delete (all backed by the mock router).

### Media & Placeholders
- Placeholder images (`cat1.jpg`–`cat4.jpg`, `pro1.jpg`–`pro3.jpg`) live in `public/`.
  They're generated abstract graphics (angled color blocks + a repeating "speed-stripe"
  motif), not photographs — see `scripts/generate-placeholder-images.py` if you want to
  regenerate or tweak them (requires `pip install pillow`).
- Drop any new image into `public/` and reference it as `src="/your-image.png"`.

### Production Build Test
```bash
npm run build
```
Compiles into a production bundle in `dist/`. Already verified to build cleanly.

## 📁 Key Directories
- `src/components/` — Header, Footer, ProductCard, Loader, SpeedStripes (shared UI).
- `src/pages/` — Landing, Products, ProductDetail, Login, AdminDashboard, NotFound.
- `src/assets/styles.css` — the full design system (CSS variables, layout, components).
- `src/api/` — `config.js` (mock router) and `AuthContext.jsx` (mock login state).

## 🎨 Design System
- **Palette**: near-black ink (`#0B0D10`) and charcoal surfaces, signal red (`#E23428`)
  and amber (`#F2A93B`) accents, off-white text.
- **Type**: Bebas Neue for display headlines, Inter for body copy, JetBrains Mono for
  labels, prices, and spec tables.
- **Signature motif**: an angled "speed-stripe" divider (`<SpeedStripes />`) used between
  sections and as the loading indicator, echoing racing livery stripes.
