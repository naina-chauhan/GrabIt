# 🚀 Quick Start Guide

## ✅ Current Status: RUNNING

Your MERN E-Commerce platform is **LIVE** and ready to use!

### 🌐 Access Your Application:

```
Frontend:  http://localhost:3000
Backend:   http://localhost:5000
Network:   http://172.16.0.2:3000
```

---

## 📋 3-Step Setup to Start Using

### Step 1: Add Sample Data (2 minutes)

Open MongoDB Compass or MongoDB Shell and run:

```bash
# Connect to MongoDB
mongosh

# Switch to database
use ecommerce

# Copy and paste the entire content from sample-data.js file
# Or run it directly:
load('sample-data.js')
```

This will create:
- ✅ Admin account (admin@embers.com / admin123)
- ✅ 3 Categories (Electronics, Fashion, Home & Living)
- ✅ 8 Sample products with images
- ✅ 1 Coupon code (WELCOME20)

### Step 2: Login as Admin

1. Go to http://localhost:3000/login
2. Email: `admin@embers.com`
3. Password: `admin123`
4. Access admin dashboard: http://localhost:3000/admin/dashboard

### Step 3: Test Customer Flow

1. Open http://localhost:3000 in incognito/private window
2. Click "Register" and create a customer account
3. Browse products
4. Add items to cart
5. Proceed to checkout
6. Place an order

---

## 🎯 What You Can Do Now

### As Customer:
- ✅ Browse 8 sample products
- ✅ Search and filter products
- ✅ Add to cart and wishlist
- ✅ Checkout with address
- ✅ Track orders
- ✅ Leave reviews (after order delivery)
- ✅ Use coupon: **WELCOME20** (20% off on orders $50+)

### As Admin:
- ✅ View dashboard analytics
- ✅ Manage products (add/edit/delete)
- ✅ Manage orders (update status)
- ✅ Manage users (block/unblock)
- ✅ Approve/reject reviews
- ✅ Create/manage coupons

---

## 🔄 Restart Servers

### Option 1: Use the Batch File
```bash
# Double-click start.bat
# Or run in terminal:
start.bat
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
node backend/server.js

# Terminal 2 - Frontend
cd frontend
npm start
```

### Option 3: Concurrent (Development)
```bash
npm run dev
```

---

## 🛠️ Common Tasks

### Add More Products
1. Login as admin
2. Go to http://localhost:3000/admin/products
3. Click "Add Product" (or use MongoDB directly)

### Create More Admins
```javascript
// In MongoDB
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)
```

### Test Order Flow
1. Add products to cart as customer
2. Checkout and place order
3. Login as admin
4. Go to Orders section
5. Update order status: pending → processing → shipped → delivered

### Test Email Notifications
Update `.env` file with your SMTP settings:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

---

## 📱 Test on Mobile

Your app is responsive! Test on mobile:
```
http://172.16.0.2:3000
```

Or use browser DevTools (F12) → Toggle device toolbar

---

## 🎨 Customize

### Change Colors
Edit `frontend/src/index.css`:
```css
:root {
  --primary-bg: #2C3E50;
  --secondary-bg: #41436A;
  --accent: #984063;
  --primary-cta: #F64668;
  --secondary-cta: #FF9677;
}
```

### Change Logo
Edit `frontend/src/components/Header.js`:
```javascript
<Link to="/" className="logo">YOUR BRAND</Link>
```

---

## 🐛 Troubleshooting

### Backend not responding?
```bash
# Check if MongoDB is running
Get-Service MongoDB

# Restart backend
# Stop current process (Ctrl+C)
node backend/server.js
```

### Frontend not loading?
```bash
# Clear cache and restart
cd frontend
rm -rf node_modules/.cache
npm start
```

### Port already in use?
```bash
# Find and kill process
netstat -ano | findstr :3000
taskkill /PID <process_id> /F
```

### MongoDB connection error?
Check `.env` file:
```env
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
```

---

## 📊 Database Collections

Your MongoDB has these collections:
- `users` - Customer and admin accounts
- `products` - Product catalog
- `categories` - Product categories
- `orders` - Customer orders
- `reviews` - Product reviews
- `coupons` - Discount coupons

View them in MongoDB Compass: `mongodb://127.0.0.1:27017/ecommerce`

---

## 🎓 Learn More

### Project Structure
```
├── backend/          # Node.js/Express API
├── frontend/         # React application
├── uploads/          # Product images
├── .env             # Environment variables
├── sample-data.js   # Sample data script
└── start.bat        # Quick launcher
```

### Key Files
- `backend/server.js` - Main server file
- `frontend/src/App.js` - React app entry
- `frontend/src/store/` - Redux state management
- `backend/routes/` - API endpoints
- `backend/models/` - Database schemas

---

## 🚀 Next Steps

1. ✅ Add sample data (if not done)
2. ✅ Test all features
3. ✅ Customize branding
4. ✅ Add real product images
5. ✅ Configure email settings
6. ✅ Set up Stripe for payments
7. ✅ Deploy to production

---

## 💡 Pro Tips

- Use **WELCOME20** coupon for testing checkout
- Test order flow: pending → processing → shipped → delivered
- Reviews only work for delivered orders
- Admin can approve/reject reviews
- Cart persists in localStorage
- JWT tokens expire in 7 days

---

## 📞 Need Help?

Check these files:
- `README.md` - Full documentation
- `SETUP_COMPLETE.md` - Detailed setup info
- `sample-data.js` - Sample data examples

---

**🎉 Happy Building! Your e-commerce platform is ready to scale!**
