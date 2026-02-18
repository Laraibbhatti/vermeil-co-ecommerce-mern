# Vermeil Co - Backend API

A Node.js and MongoDB-based e-commerce backend API with user authentication, product management, shopping cart, orders, and wishlist functionality.

## Features

- ✅ User Authentication (Register/Login with JWT)
- ✅ Product Management (CRUD operations)
- ✅ Shopping Cart Management
- ✅ Order Management
- ✅ Wishlist Management
- ✅ Product Reviews and Ratings
- ✅ Admin Dashboard functionality
- ✅ MongoDB Database Integration

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

1. **Install MongoDB Compass** (for database management)
   - Download from: https://www.mongodb.com/products/compass
   - Install and launch the application

2. **Start MongoDB Server**
   ```bash
   # On macOS using Homebrew
   brew services start mongodb-community
   
   # Or if MongoDB is not installed via Homebrew
   mongod
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Configure Environment Variables**
   
   Edit `.env` file in the backend root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/vermeil-co
   NODE_ENV=development
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   JWT_EXPIRE=7d
   ```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Products
- `GET /api/products` - Get all products with pagination & filtering
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)
- `POST /api/products/:id/review` - Add review to product

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status (Admin only)
- `GET /api/orders/admin/all` - Get all orders (Admin only)

### Wishlist
- `GET /api/wishlist` - Get user wishlist
- `POST /api/wishlist/add` - Add product to wishlist
- `DELETE /api/wishlist/remove` - Remove product from wishlist

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

### User Roles
- **User** - Regular customer
- **Admin** - Can manage products and orders

## Database Models

### User
- id, name, email, password, role, profileImage, address, phone, isActive, timestamps

### Product
- id, name, description, price, originalPrice, category, image, images, stock, rating, reviews, isActive, timestamps

### Order
- id, userId, items, shippingAddress, totalAmount, shippingCost, tax, status, paymentMethod, paymentStatus, notes, timestamps

### Cart
- id, userId, items, totalPrice, timestamps

### Wishlist
- id, userId, products, timestamps

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/vermeil-co |
| NODE_ENV | Environment | development, production |
| JWT_SECRET | JWT signing key | your_secret_key |
| JWT_EXPIRE | Token expiration time | 7d |

## Example Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Get Products with Filters
```bash
curl "http://localhost:5000/api/products?category=jewelry&search=ring&page=1&limit=12"
```

### Add to Cart (requires token)
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "65a1234567890abcdef12345",
    "quantity": 2
  }'
```

## MongoDB Compass Usage

1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Create a new database named `vermeil-co`
4. View collections: Users, Products, Orders, Carts, Wishlists

## Connecting Frontend to Backend

In your React frontend, update API calls to:
```javascript
const API_URL = 'http://localhost:5000/api';

// Example
fetch(`${API_URL}/products`)
  .then(res => res.json())
  .then(data => console.log(data));
```

Update CORS settings in `server.js` if needed for different frontend URLs.

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB server is running: `brew services start mongodb-community`
- Check MongoDB URI in `.env` file
- Verify MongoDB is installed

### Port Already in Use
```bash
# Find and kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

### JWT Token Errors
- Ensure `Authorization: Bearer <token>` format in headers
- Check if token has expired
- Verify `JWT_SECRET` is set correctly

## Security Notes

⚠️ **Important for Production:**
- Change `JWT_SECRET` to a strong random value
- Use environment variables for sensitive data
- Enable HTTPS
- Implement rate limiting
- Add input validation and sanitization
- Use environment-specific configurations

## Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Email notifications
- Product image uploads
- Advanced search and filters
- Analytics dashboard
- Inventory management
- Product recommendations

## License

ISC

## Support

For issues or questions, please contact the development team.
