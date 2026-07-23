# 🛍️ Shopping Hub · Enterprise-Grade React E-Commerce Platform

---

![HOSTING](https://img.shields.io/badge/HOSTING-VERCEL-black?style=for-the-badge)
![FRONTEND](https://img.shields.io/badge/FRONTEND-REACT%2018-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![BUILD](https://img.shields.io/badge/BUILD-VITE-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![STATE](https://img.shields.io/badge/STATE-REDUX%20TOOLKIT-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![STYLING](https://img.shields.io/badge/STYLING-SASS%20%2F%20SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![SLIDER](https://img.shields.io/badge/CAROUSEL-SWIPER.JS-6332F6?style=for-the-badge)
![API](https://img.shields.io/badge/DATA-DUMMYJSON%20REST-005B96?style=for-the-badge)

---

## 📖 Executive Summary

**Shopping Hub** is a premium, high-performance e-commerce single-page application (SPA) engineered on **React 18**, **Vite**, and **Redux Toolkit**. The application delivers a modern, high-converting digital shopping experience — connecting customers with diverse product lines (Smartphones, Laptops, Fragrances, Skincare, Apparel, Home Decor, and more) through a highly responsive, mobile-first frontend.

Built as a production-grade portfolio showcase, the platform integrates an autoplay promo **Swiper.js** slider, live asynchronous category filtering, dynamic search matching, rich product details (with discount rates and ratings), and a centralized shopping cart. Global state is managed cleanly using Redux Toolkit slices, ensuring real-time UI synchronization across search filters, cart counts, and checkout totals — all packaged in a clean, professional interface with robust custom Sass (SCSS) styling.

---

## 🖼️ Visual Tour

### Home & Promotional Experience

<table>
  <tr>
    <td><img src="assets/1.png" alt="Shopping Hub homepage with full-screen banner carousel" width="100%"/></td>
    <td><img src="assets/2.png" alt="Dynamic category navigation and responsive product grid" width="100%"/></td>
  </tr>
</table>

The landing experience welcomes users with a dynamic hero promo slider, primary categories, and curated products catalog, all rendered in a clean, modern design.

---

### Product Categories & Live Catalog

<table>
  <tr>
    <td><img src="assets/3.png" alt="Laptops and computers category grid" width="100%"/></td>
    <td><img src="assets/4.png" alt="Smartphones and mobile accessories category grid" width="100%"/></td>
  </tr>
  <tr>
    <td colspan="2"><img src="assets/5.png" alt="Fragrances and skincare category grid" width="100%"/></td>
  </tr>
</table>

Interactive category navigation filters product segments on the fly, rendering responsive layouts showing detailed pricing, savings discounts, and review metrics.

---

### Product Details & Specs

<table>
  <tr>
    <td><img src="assets/6.png" alt="Detailed product view with zoom and title info" width="100%"/></td>
    <td><img src="assets/7.png" alt="Detailed product rating, category and description details" width="100%"/></td>
  </tr>
  <tr>
    <td colspan="2"><img src="assets/8.png" alt="Quantity controls and Add to Cart/Buy Now controls" width="100%"/></td>
  </tr>
</table>

The Single Product details page features high-resolution product imagery, user ratings, detailed attributes (brand, stock status, category), active quantity adjusters, and immediate add-to-cart triggers.

---

### Centralized Shopping Cart & Quantities

<table>
  <tr>
    <td><img src="assets/9.png" alt="Shopping cart list interface" width="100%"/></td>
    <td><img src="assets/10.png" alt="Cart items with quantity modifiers" width="100%"/></td>
  </tr>
  <tr>
    <td colspan="2"><img src="assets/11.png" alt="Cart total pricing, subtotal, and checkout flow" width="100%"/></td>
  </tr>
</table>

The cart page aggregates products, calculates individual subtotals, manages item increments/decrements, handles direct removals, and processes checkout tallies dynamically via global state hooks.

---

### Authentication & Secure Access

<table>
  <tr>
    <td><img src="assets/12.png" alt="Sign In form with email and password" width="100%"/></td>
    <td><img src="assets/13.png" alt="Register form with name, email and password" width="100%"/></td>
  </tr>
</table>

A modular sign-in portal supports dual-mode **Sign In** and **Create Account** templates, persisting customer sessions via LocalStorage.

---

### Dynamic Search & Order History

<table>
  <tr>
    <td><img src="assets/14.png" alt="Search query input and suggestions" width="100%"/></td>
    <td><img src="assets/15.png" alt="Search results grid matching query" width="100%"/></td>
  </tr>
  <tr>
    <td colspan="2"><img src="assets/16.png" alt="My Orders history page displaying past orders" width="100%"/></td>
  </tr>
</table>

Users can search for specific items using the search bar and view active search results, as well as access their purchase history in the Order History section.

---

## 🏗️ High-Level Architecture

The diagram below illustrates the end-to-end data flow across the client layer, Redux store slices, and the external REST API infrastructure.

```mermaid
flowchart TB
    subgraph Deployment["Deployment (Vercel / Netlify / Static Host)"]
        Host["Production Edge CDN"]
    end

    subgraph Client["Client Layer (React 18 + Vite)"]
        UI["Interactive SPA UI"]
        Router["React Router v6 Navigation<br/>(Home · Cart · Search · Category · Orders · Login)"]
        Swiper["Swiper.js Carousel<br/>(Homepage Banner Slider)"]
        Sass["Sass/SCSS Styling Engine"]
    end

    subgraph ReduxStore["State Management (Redux Toolkit)"]
        Store["Redux Store"]
        ProductSlice["productSlice<br/>(Catalog & Search State)"]
        CategorySlice["categorySlice<br/>(Category Filters State)"]
        CartSlice["cartSlice<br/>(Cart Items, Totals & Actions)"]
        ModalSlice["modalSlice & sidebarSlice<br/>(UI Modals/Sidebar States)"]
    end

    subgraph ExternalAPI["External Data Layer"]
        DummyJSON["DummyJSON REST API<br/>(https://dummyjson.com/)"]
    end

    subgraph Components["UI Component Architecture"]
        Header["Navbar (Search, Auth Info, Cart Count)"]
        HomeViews["HomePage (Slider, Category Grid, ProductList)"]
        ProductDetails["SingleProduct (Details, Zoom, Specs)"]
        CartView["Cartpage (Quantity, Total price, Order CTA)"]
        OrdersView["OrderHistory (Past Transactions)"]
    end

    Host --> UI
    UI --> Router
    UI --> Swiper
    UI --> Sass
    UI --> Store

    Store --> ProductSlice
    Store --> CategorySlice
    Store --> CartSlice
    Store --> ModalSlice

    ProductSlice <-->|"fetch() asynchronous thunks"| DummyJSON
    CategorySlice <-->|"fetch() asynchronous thunks"| DummyJSON

    Store --> Components

    style Client fill:#1a1a2e,stroke:#e94560,color:#fff
    style ReduxStore fill:#16213e,stroke:#0f3460,color:#fff
    style ExternalAPI fill:#0f2b1d,stroke:#2e7d32,color:#fff
    style Deployment fill:#0f0f0f,stroke:#333,color:#fff
```

---

## 📊 Low-Level Architecture

The sequence diagram below details the **Product-to-Cart Purchase Journey** interaction flow — covering homepage loads, API requests, category filtering, cart dispatching, and checkout completion.

```mermaid
sequenceDiagram
    actor User
    participant React as React Client (App)
    participant Store as Redux Store (Slices)
    participant API as DummyJSON API
    participant Cart as Cart Page / Navbar

    User->>React: Load Application
    React->>Store: dispatch(fetchProducts() & fetchCategories())
    Store->>API: GET https://dummyjson.com/products
    API-->>Store: Return product & category datasets
    Store-->>React: Update state & re-render Home (Slider & ProductList)
    React-->>User: Show homepage UI with products catalog

    User->>React: Click on Category Tab (e.g. "Smartphones")
    React->>Store: dispatch(fetchProductsByCategory("smartphones"))
    Store->>API: GET https://dummyjson.com/products/category/smartphones
    API-->>Store: Return filtered products list
    Store-->>React: Update state & re-render Category view
    React-->>User: Display smartphones in grid

    User->>React: Click Product Card
    React-->>User: Navigate to SingleProduct page & fetch details

    User->>React: Select quantity & click "Add to Cart"
    React->>Store: dispatch(addToCart({product, quantity}))
    Store->>Store: Update cart items array & calculate total price/qty
    Store-->>Cart: Refresh Navbar badge count & Cart list
    Cart-->>User: Display updated badge & cart slide-in

    User->>React: Navigate to /cart and click "Checkout" / "Place Order"
    React->>Store: dispatch(clearCart() & addOrder(items))
    Store-->>React: Empty cart & record transaction history
    React-->>User: Navigate to /orders & show confirmation toast
```

---

## ✨ Core Modules & Capabilities

### 1) Shopping Experience (User-Facing)
- **Hero Slider:** Autoplay banner displaying announcements using custom Swiper configs.
- **Product Catalog Grid:** Full list display with ratings, discount badges, pricing, and category filters.
- **Dynamic Genre-like Filtering:** Asynchronous products loading based on specific categories (Tech, Beauty, Decor, Fashion, and more).
- **Single Product Inspector:** Details page presenting comprehensive specs, stock tracking, discount calculations, and quantity adjusters.
- **Global Search:** Immediate lookup header searching across DummyJSON databases.

### 2) Cart & Order Processing
- **Cart Manager:** Interactive cart summary page handling item additions, direct quantity modifiers, item removal, and subtotal aggregations.
- **Navbar Integration:** Real-time badge counter mirroring active cart totals instantly.
- **Order Registry:** OrderHistory layout showing previous simulation checkouts.

### 3) State Management & Architecture
- **Unified Global State:** Centralized Redux Store routing cart behaviors, product collections, and category filters.
- **Asynchronous Thunks:** Asynchronous dispatch flows handling API request lifecycles.
- **Modular styling:** Scoped Sass/SCSS files managing layout grids, color palettes, and components.

---

## 🧳 Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18, Vite | High-performance client framework and fast build bundler. |
| **State Store** | Redux Toolkit, React-Redux | Centralized global state management (cart, search, catalog, categories). |
| **Styling** | Sass (SCSS) | Premium styling grids, styling tokens, and modular stylesheets. |
| **Slider** | Swiper.js 12 | Autoplay banner carousels on the main homepage. |
| **Router** | React Router DOM v6 | Clientside navigation & page boundaries (Home, Cart, Orders, Search, Category). |
| **Data Layer** | DummyJSON REST API | Mock server serving hundreds of catalog items. |

---

## 📂 Project Structure

```
shoppinh-hub-main/
├── assets/                          # Root assets for README Visual Tour (1.png to 16.png)
├── public/                          # Static public assets (logos, favicon)
├── src/
│   ├── assets/                      # Application assets (images, icons)
│   │   └── images/                  # Slider images and loading spinner
│   ├── components/                  # Reusable UI components
│   │   ├── Category/                # Homepage category carousel/grid
│   │   ├── Error/                   # Error boundary/fallback screen
│   │   ├── Footer/                  # Persistent footer
│   │   ├── Loader/                  # Loading spinner component
│   │   ├── LoginPage/               # Login & Sign Up credentials UI
│   │   ├── Navbar/                  # Header nav with search, logo, cart status, auth status
│   │   ├── ProductList/             # Interactive products grid
│   │   ├── SearchPage/              # Search results view
│   │   ├── SingleCategory/          # Individual category rows
│   │   ├── SingleProduct/           # Full product details page
│   │   └── Slider/                  # Hero banner carousel (Swiper.js)
│   ├── pages/                       # Application page wrappers
│   │   ├── Cartpage/                # Shopping cart details & checkout list
│   │   ├── Category/                # Category listing page
│   │   ├── Home/                    # Landing page containing Slider, Category, ProductList
│   │   ├── OrderHistory/            # Order verification list
│   │   └── index.jsx                # Pages index file for exports
│   ├── store/                       # Redux Toolkit global state store
│   │   ├── cartSlice.js             # Cart management state
│   │   ├── categorySlice.js         # Category listings & products by category state
│   │   ├── modalSlice.js            # Modal controls slice
│   │   ├── productSlice.js          # Product data, details, and search state
│   │   ├── sidebarSlice.js          # Sidebar state (mobile view)
│   │   └── store.js                 # Redux store configuration
│   ├── utils/                       # API URLs, helpers, and image constants
│   ├── App.jsx                      # App routes and Redux Provider setup
│   ├── App.scss                     # Global styling and variables
│   └── main.jsx                     # Entry point mapping React DOM
├── index.html                       # Base HTML shell
├── vite.config.js                   # Vite tooling configuration
└── package.json                     # Node dependencies
```

---

## 📌 Experience Highlights
- **Real-Time Data Integration:** Connects directly with DummyJSON APIs using thunk triggers for production-ready listings.
- **Redux-Driven Synchronizations:** Keeps cart totals, item additions, search terms, and login statuses in perfect alignment across pages.
- **Responsive Layout Architecture:** Adaptive grid configurations scaling components from compact screens to desktops.
- **LocalStorage Retention:** Automatically stores user authentication credentials and order logs across sessions.

---

## 🖥️ Screens Overview

| Screen | Description |
| :--- | :--- |
| **Home & Hero** | Dynamic banner promo slides, major category quick tabs, and trending catalog products list. |
| **Categories Grid** | Segmented view listing products matching clicked category slug (e.g. laptops). |
| **Product Detail** | Full page showing title, description, reviews, stock state, discount, quantity controls, and cart triggers. |
| **Shopping Cart** | Checkout page summarizing items, adjusting quantities, deleting items, and showing purchase actions. |
| **Order History** | Record log tracking previously purchased mock orders. |
| **Authentication** | Client login and registration layouts storing active session. |

---

## 📝 Feature Summary
- **Reactive Navigation Count:** Instantly update checkout badge values upon card addition/removals.
- **Mobile Drawer:** Custom side drawer toggle resolving responsive hamburger menus for tablets & phones.
- **Discount & Stock Calculators:** Automatically highlights promotional saving rates and stock levels per product listing.

---

## 🔒 Notes & Security
- **API Simulation:** Fetch queries query public DummyJSON mock APIs, demanding zero auth key settings.
- **Frontend Authentication:** The Login/Signup layouts simulate actual verification flows by processing user objects in LocalStorage.

---

## 📜 License & Rights
This repository and its contents are proprietary and intended for demonstration purposes only. Redistribution, copying, or using this codebase without explicit permission is not allowed.

All rights reserved. Developed by Muhammad Bilal (Full-Stack Software Architect).

---

<p align="center"><strong>Shopping Hub — Premium Retail, Streamlined E-Commerce, Built Better.</strong></p>
