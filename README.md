# ShopSphere - MERN E-Commerce Platform

ShopSphere is a full-stack, modern E-Commerce Web Application built with the MERN stack (MongoDB, Express, React, Node.js). It features a responsive UI/UX, robust state management with Redux Toolkit, and comprehensive administrative capabilities.

## 🚀 Features

### User Features
- Browse and search products
- Product pagination and filtering
- Shopping cart functionality
- Secure checkout process (Shipping, Payment Method, Place Order)
- User profile & order history
- JWT Authentication

### Admin Features
- Admin dashboard 
- Manage products (Create, Edit, Delete)
- Manage users (View, Update Admin status, Delete)
- Manage orders (Mark as delivered)

## 💻 Tech Stack

**Frontend:**
- React.js + Vite
- Tailwind CSS v4 for styling
- React Router DOM for routing
- Redux Toolkit for state management
- Axios for API requests
- Framer Motion for smooth animations
- React Hot Toast for notifications

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Tokens (JWT) for authentication
- bcryptjs for password hashing

## 🛠️ Installation Steps

1. **Clone the repository** (if not already local)
2. **Setup Backend:**
   - Navigate to the backend folder: `cd backend`
   - Install dependencies: `npm install`
   - Create or update the `.env` file with your credentials (see Environment Variables below).
   - Seed the database with sample products: `npm run data:import`
   - Start the development server: `npm run dev`

3. **Setup Frontend:**
   - Navigate to the frontend folder: `cd frontend`
   - Install dependencies: `npm install`
   - Start the Vite development server: `npm run dev`

## 🌍 Environment Variables

Create a `.env` file in the `backend` directory with the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
FRONTEND_URL=http://localhost:5173
```

> **Note:** If you are using a local MongoDB installation, your `MONGO_URI` will look something like `mongodb://127.0.0.1:27017/shopsphere`. If you are using MongoDB Atlas, paste your connection string here.

## 📡 API Endpoints

### Authentication & Users
- `POST /api/users/login` - Authenticate user & get token
- `POST /api/users` - Register a new user
- `GET /api/users/profile` - Get user profile

### Products
- `GET /api/products` - Fetch all products
- `GET /api/products/:id` - Fetch single product

### Orders
- `POST /api/orders` - Create new order

*(Note: Admin endpoints and full CRUD operations are part of the complete API architecture)*

## 🚀 Deployment Guide

To deploy this application for production:
1. Build the frontend: `cd frontend && npm run build`
2. Configure your backend to serve the static files from `frontend/dist`.
3. Set your production environment variables (e.g., in Heroku, Render, or Vercel).
4. Ensure your MongoDB Atlas cluster allows incoming connections from your deployment server's IP address.
