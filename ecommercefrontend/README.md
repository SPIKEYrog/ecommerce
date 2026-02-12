# 🛒 eKart — MERN Stack E-Commerce Application

A production-ready, full-stack E-Commerce web application built with **MongoDB, Express.js, React.js, and Node.js**. Features a modern, Amazon/Flipkart-inspired UI with dark mode, animations, and role-based access for Users, Sellers, and Admins.

---

## ✨ Features

### 🛍️ Customer
- Browse products with filtering, sorting, and pagination
- Search with autocomplete suggestions
- Product details with image gallery & specifications
- Shopping cart with quantity management
- Wishlist functionality
- Multi-step checkout (Shipping → Payment → Review)
- Order tracking and history
- User profile management

### 📦 Seller
- Seller dashboard with stats (products, orders, earnings)
- Product management via API

### 🔧 Admin
- Admin dashboard with analytics (users, revenue, orders)
- User management (roles, banning)
- Order management (status updates)
- Category management

### 🎨 UI/UX
- Dark/Light mode toggle
- Responsive design (mobile-first)
- Smooth animations (Framer Motion)
- Loading skeletons
- Toast notifications
- Glassmorphism design elements

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Redux Toolkit, React Router 7, Vite 7, Tailwind CSS 4 |
| **Backend** | Node.js, Express.js, MongoDB, Mongoose |
| **Auth** | JWT (HttpOnly cookies + Bearer tokens) |
| **Payments** | Stripe (with mock mode for dev) |
| **Images** | Cloudinary |
| **Styling** | Tailwind CSS 4 + custom CSS variables |
| **Animations** | Framer Motion |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone & Install

```bash
git clone <your-repo>
cd ecommercefrontend

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ekart
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
COOKIE_EXPIRE=7

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret

CLIENT_URL=http://localhost:5173
```

### 3. Seed Database (Optional)

```bash
cd backend
node utils/seedData.js
```

This creates demo accounts:
- **Admin**: admin@ecommerce.com / admin123
- **Seller**: seller@ecommerce.com / seller123
- **User**: user@ecommerce.com / user123

### 4. Run Development Servers

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/v1

---

## 📁 Project Structure

```
ecommercefrontend/
├── backend/
│   ├── config/          # DB, Cloudinary config
│   ├── controllers/     # Request handlers
│   ├── middlewares/      # Auth, error, upload, rate limit
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── utils/            # Utilities (AppError, ApiFeatures, etc.)
│   └── server.js         # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── app/          # Redux store
│   │   ├── components/   # UI components (Navbar, Footer, ProductCard)
│   │   ├── features/     # Redux slices
│   │   ├── layouts/      # Page layouts
│   │   ├── pages/        # Route pages
│   │   ├── services/     # API service (Axios)
│   │   ├── App.jsx       # Router setup
│   │   └── main.jsx      # Entry point
│   └── index.html
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register user |
| POST | `/api/v1/auth/login` | Login |
| GET | `/api/v1/products` | Get products (with filters) |
| GET | `/api/v1/products/:id` | Get single product |
| GET | `/api/v1/cart` | Get cart |
| POST | `/api/v1/cart` | Add to cart |
| POST | `/api/v1/orders` | Create order |
| GET | `/api/v1/orders/me` | My orders |
| POST | `/api/v1/wishlist` | Toggle wishlist |
| GET | `/api/v1/admin/dashboard` | Admin stats |

---

## 📄 License

MIT License — free to use for personal and commercial projects.
