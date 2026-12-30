# 🛍️ ShopEase – Full-Stack E-Commerce Platform

ShopEase is a full-stack e-commerce web application built using the MERN stack. It provides a seamless online shopping experience with product browsing, user authentication, persistent shopping carts, secure order processing, and role-based admin management.

🌐 **Live Demo:** https://shop-ease-u3ay.vercel.app  
💻 **GitHub Repository:** https://github.com/Suhani-patil-1012/ShopEase

---

## ✨ Features

### 👤 Customer Features
- User registration and login with JWT authentication.
- Browse products across multiple categories.
- Search, filter, and sort products.
- View detailed product information.
- Add products to wishlist.
- Add products to cart and update quantities.
- Persistent shopping cart stored in MongoDB.
- Checkout with Cash on Delivery (COD).
- View order history and order status.

### 🔐 Admin Features
- Dedicated admin dashboard.
- Add, update, and delete products.
- Manage product prices and inventory.
- View registered customers.
- View and manage customer orders.
- Update order statuses.
- Access restricted through role-based authorization.

### ⚙️ Backend Features
- RESTful API development using Express.js.
- MongoDB database integration.
- JWT-based authentication.
- Role-based access control.
- Server-side product price calculation during checkout.
- Stock availability validation and inventory updates.
- Protected customer and admin routes.

### 📱 User Interface
- Responsive design for desktop and mobile devices.
- Mobile-friendly navigation with hamburger menu.
- Clean and modern shopping interface.
- Category-based product browsing.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| JavaScript | Application logic |
| HTML5 | Structure |
| CSS3 | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| Lucide React | Icons |
| Vercel | Frontend deployment |
| Render | Backend deployment |

---

## 📂 Project Structure

```text
ShopEase/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── vercel.json
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run ShopEase locally.

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or MongoDB database

### 1. Clone the repository

```bash
git clone https://github.com/Suhani-patil-1012/ShopEase.git
```

### 2. Navigate to the project

```bash
cd ShopEase
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your own MongoDB connection string and a secure JWT secret.

### 5. Start the backend

```bash
node server.js
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local development URL displayed by Vite, usually:

```text
http://localhost:5173
```

---

## 🔒 Authentication & Authorization

ShopEase uses JWT-based authentication to protect user-specific operations.

- Customers can access their own carts and orders.
- Admin routes are restricted to authenticated administrators.
- Public registration creates customer accounts.
- Product management and order management require admin privileges.

---

## 🌱 Future Enhancements

- Integration of a real online payment gateway.
- Product reviews and ratings.
- Advanced analytics dashboard.
- Product recommendations.
- Email notifications for order updates.

---

## 👩‍💻 Developer

**Suhani Patil**

BE Computer Engineering Student | Aspiring Software Engineer

Built as a full-stack development project to gain practical experience in frontend development, backend API design, database management, authentication, and deployment.

---

⭐ If you find this project interesting, feel free to explore the repository!

## 📸 Project Screenshots

### Homepage
![ShopEase Homepage](screenshots/homepage.png)

### Product Details
![Product Details](screenshots/product-details.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### My Orders
![My Orders](screenshots/my-orders.png)
