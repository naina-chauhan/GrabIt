# MERN E-Commerce Platform

A complete, production-ready e-commerce website built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 🎨 Design

Built with the **Embers** color palette:
- Primary Background: `#2C3E50` (deep navy)
- Secondary Background: `#41436A`
- Accent: `#984063`
- Primary CTA: `#F64668`
- Secondary CTA: `#FF9677`
- Dark-mode UI with modern, premium design

## 🚀 Tech Stack

### Frontend
- React.js 18 (functional components)
- Redux Toolkit (state management)
- React Router v6 (routing)
- Axios (API calls)
- React Toastify (notifications)
- React Icons
- Lazy loading & code splitting

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT authentication with refresh tokens
- Bcrypt (password hashing)
- Nodemailer (email notifications)
- Express Rate Limiting
- Helmet (security headers)
- Multer (file uploads)

## ✨ Features

### Customer Features
- User registration & login with JWT authentication
- Password reset via email
- Product browsing with search, filters, and sorting
- Product detail pages with image gallery
- Shopping cart (persistent in localStorage)
- Wishlist functionality
- Checkout with address management
- Multiple payment methods (Card/COD)
- Order tracking and history
- Product reviews and ratings
- Profile management
- Email notifications

### Admin Features
- Secure admin dashboard
- Product CRUD operations
- Category management
- User management (block/unblock)
- Order management with status updates
- Sales analytics and revenue tracking
- Review moderation
- Inventory management
- Coupon system

### Advanced Features
- Role-based access control
- Refresh token rotation
- Input validation & sanitization
- Rate limiting
- Optimized database queries with indexing
- Image optimization
- Responsive design (mobile-first)
- Skeleton loaders
- Error boundaries
- SEO-friendly structure

## 📁 Project Structure

```
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── categoryController.js
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   ├── reviewController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   ├── rateLimiter.js
│   │   └── upload.js
│   ├── models/
│   │   ├── Category.js
│   │   ├── Coupon.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   ├── Review.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── couponRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── sendEmail.js
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── AdminRoute.js
│       │   ├── ErrorBoundary.js
│       │   ├── Footer.js
│       │   ├── Header.js
│       │   ├── Loader.js
│       │   ├── PrivateRoute.js
│       │   └── ProductCard.js
│       ├── pages/
│       │   ├── admin/
│       │   │   ├── Dashboard.js
│       │   │   ├── Orders.js
│       │   │   ├── Products.js
│       │   │   └── Users.js
│       │   ├── Cart.js
│       │   ├── Checkout.js
│       │   ├── Home.js
│       │   ├── Login.js
│       │   ├── OrderDetail.js
│       │   ├── Orders.js
│       │   ├── OrderSuccess.js
│       │   ├── ProductDetail.js
│       │   ├── Products.js
│       │   ├── Profile.js
│       │   ├── Register.js
│       │   └── Wishlist.js
│       ├── store/
│       │   ├── slices/
│       │   │   ├── authSlice.js
│       │   │   ├── cartSlice.js
│       │   │   ├── orderSlice.js
│       │   │   ├── productSlice.js
│       │   │   └── wishlistSlice.js
│       │   └── store.js
│       ├── App.js
│       ├── index.css
│       └── index.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the repository
```bash
git clone <repository-url>
cd mern-ecommerce
```

### 2. Install dependencies

#### Backend
```bash
npm install
```

#### Frontend
```bash
cd frontend
npm install
cd ..
```

### 3. Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password

STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

CLIENT_URL=http://localhost:3000
```

### 4. Create uploads folder
```bash
mkdir uploads
```

## 🚀 Running the Application

### Development Mode

#### Run backend and frontend concurrently:
```bash
npm run dev
```

#### Or run separately:

**Backend:**
```bash
npm run server
```

**Frontend:**
```bash
npm run client
```

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Production Mode

#### Build frontend:
```bash
npm run build
```

#### Start server:
```bash
NODE_ENV=production npm start
```

## 👤 Admin Setup

To create an admin user, manually update a user document in MongoDB:

```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Or register a new user and update via MongoDB Compass/Shell.

## 🔐 Security Features

- JWT with refresh token rotation
- Password hashing with bcrypt (12 rounds)
- Protected routes (frontend & backend)
- Role-based access control
- Input validation with express-validator
- Rate limiting (100 requests per 15 minutes)
- Helmet for security headers
- CORS configuration
- XSS protection
- MongoDB injection prevention

## 📦 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/:id/related` - Get related products

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/myorders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/pay` - Update order to paid

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id/status` - Update order status
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/block` - Block user
- `PUT /api/admin/users/:id/unblock` - Unblock user

## 🎯 Performance Optimizations

- Database indexing on frequently queried fields
- Lazy loading of React components
- Image optimization
- Code splitting
- Persistent cart in localStorage
- Optimized MongoDB queries
- Rate limiting to prevent abuse

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly UI elements
- Optimized images for different screen sizes

## 🧪 Testing

Run tests (when implemented):
```bash
npm test
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please follow standard Git workflow.

## 📧 Support

For support, email support@embers.com

---

Built with ❤️ using the MERN stack
