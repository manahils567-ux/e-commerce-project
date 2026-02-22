# ShopZone – Responsive E-Commerce Web Application

A fully responsive e-commerce front-end built with **React.js**, **Bootstrap**, and **React Router DOM** as part of a MERN Stack internship task at **U Devs**.

---

## Pages / Components Implemented

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero section, category cards, featured products, feature highlights |
| Products Listing | `/products` | Filter by category & price, sort, search, 12 products |
| Product Detail | `/products/:id` | Full product info, quantity selector, related products |
| Cart | `/cart` | Cart items, quantity update, order summary, checkout |
| Login | `/login` | Email/password form with validation |
| Sign Up | `/signup` | Registration form with validation |
| Admin Dashboard | `/admin` | Dashboard, Products, Orders, Customers, Analytics, Settings |

### Reusable Components
- `Navbar` – responsive, sticky, with cart badge count and user auth menu  
- `Footer` – links, newsletter form, social icons  
- `ProductCard` – used across Home, Products, and ProductDetail pages

---

## Technologies Used

- **React.js** (v18) – functional components, hooks
- **React Router DOM** (v6) – client-side routing
- **Bootstrap** (v5.3) + **React-Bootstrap** – responsive layout & components
- **Bootstrap Icons** – icon set throughout the UI
- **Context API** – global cart state (`CartContext`) and auth state (`AuthContext`)
- **JavaScript ES6+** – arrow functions, destructuring, spread, modules

---

## Steps to Run the Project

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation & Setup

```bash
# 1. Navigate into the project folder
cd "interenship task"

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

---

## Folder Structure

```
src/
├── components/
│   ├── Navbar.js          # Sticky navbar with cart badge
│   ├── Footer.js          # Site footer
│   └── ProductCard.js     # Reusable product card
├── context/
│   ├── CartContext.js     # Global cart state
│   └── AuthContext.js     # Global auth state
├── data/
│   └── products.js        # 12 static product objects
├── pages/
│   ├── Home.js            # Landing page
│   ├── Products.js        # Products listing with filters
│   ├── ProductDetail.js   # Single product page
│   ├── Cart.js            # Shopping cart
│   ├── Login.js           # Login form
│   ├── Signup.js          # Registration form
│   └── AdminDashboard.js  # Full admin panel
├── App.js                 # Routes
├── index.js               # Entry point
└── index.css              # Global custom styles
```

---

## Key Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Cart count badge visible on Navbar at all times
- ✅ Add/remove items, update quantity, clear cart
- ✅ Product search, category filter, price range, sort
- ✅ Admin dashboard with collapsible sidebar, stats, tables, bar chart
- ✅ Login & Signup with form validation
- ✅ React Context API for state management (no Redux needed)
- ✅ Clean component hierarchy and folder structure

---

## Author

Developed as part of internship weekly task – **U Devs**  
Instructor: Usama Aslam | Project Manager: Yusra Noor
