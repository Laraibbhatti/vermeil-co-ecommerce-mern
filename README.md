💎 Vermeil Co – Full-Stack E-Commerce Application

A production-ready full-stack e-commerce web application built using Node.js, Express, MongoDB, and React.
The platform supports secure authentication, product management, shopping cart functionality, order processing, wishlist management, and an admin dashboard with role-based access control.

🚀 Live Features
👤 Authentication & Authorization

JWT-based secure authentication

Password hashing using bcrypt

Role-based access (User / Admin)

Persistent login sessions

🛍 Product Management

View products with filtering & pagination

Create, update, delete products (Admin only)

Product reviews & ratings

Stock management system

🛒 Shopping Cart

Add/remove products

Update item quantity

Persistent cart per user

Auto total calculation

📦 Orders

Place orders from cart

Order history per user

Admin order status management

Payment status tracking

❤️ Wishlist

Add/remove products

Persistent per-user wishlist

🏗 Tech Stack
Backend

Node.js

Express.js

MongoDB

Mongoose

JWT (jsonwebtoken)

bcryptjs

express-validator

Frontend

React.js

Context API for state management

REST API integration

📂 Project Structure
vermeil-co/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── seed.js
│
├── src/
│   └── config/api.js
│
├── SETUP_GUIDE.md
├── QUICK_START.md
└── README.md

🔐 Authentication Flow

User registers → Data saved in MongoDB

Password is hashed using bcrypt

JWT token is generated on login

Token is stored in localStorage

Protected routes verify token via middleware

🗄 Database Collections

users

products

carts

orders

wishlists

All data is fully persisted in MongoDB.

⚙️ Environment Variables

Create a .env file in the backend folder:

PORT=5000
MONGODB_URI=mongodb://localhost:27017/vermeil-co
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
NODE_ENV=development


Frontend .env:

REACT_APP_API_URL=http://localhost:5000/api


⚠️ Never commit .env files to GitHub.

🧪 Running the Project Locally
1️⃣ Install Dependencies

Backend:

cd backend
npm install


Frontend:

npm install

2️⃣ Start MongoDB

Make sure MongoDB is running locally.

3️⃣ Run Backend
cd backend
npm run dev


Runs on:

http://localhost:5000

4️⃣ Run Frontend
npm start


Runs on:

http://localhost:3000

You can register your own account.

🔒 Security Features

Password hashing (bcrypt)

JWT authentication

Role-based access control

Input validation

Environment-based configuration

CORS protection

📈 Key Learning Highlights

RESTful API design

MVC architecture

JWT authentication flow

MongoDB schema modeling

Context API state management

Full frontend-backend integration

Role-based access control implementation

🚀 Future Improvements

Stripe / PayPal integration

Image upload with Cloudinary

Email notifications

Deployment (Render / Railway / Vercel)

Performance optimization

Admin analytics dashboard

📌 Version

Version: 1.0.0
Status: Production-ready (Local Development)

📜 License

ISC

💡 About This Project

This project demonstrates full-stack application development with real-world e-commerce architecture, including authentication, database integration, admin controls, and persistent state management.
