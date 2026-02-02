// Sample Data Insertion Script for MongoDB
// Run this in MongoDB Shell or Compass

// 1. Create Admin User (password: admin123)
db.users.insertOne({
  name: "Admin User",
  email: "admin@grabit.com",
  password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIB.5QobiS",
  role: "admin",
  isBlocked: false,
  addresses: [],
  wishlist: [],
  createdAt: new Date(),
  updatedAt: new Date()
});

// 2. Create Categories
const electronicsId = db.categories.insertOne({
  name: "Electronics",
  slug: "electronics",
  description: "Electronic devices and gadgets",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

const fashionId = db.categories.insertOne({
  name: "Fashion",
  slug: "fashion",
  description: "Clothing and accessories",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

const homeId = db.categories.insertOne({
  name: "Home & Living",
  slug: "home-living",
  description: "Home decor and furniture",
  isActive: true,
  parent: null,
  createdAt: new Date(),
  updatedAt: new Date()
}).insertedId;

// 3. Create Sample Products
db.products.insertMany([
  {
    name: "Wireless Headphones Pro",
    slug: "wireless-headphones-pro",
    description: "Premium wireless headphones with active noise cancellation and 30-hour battery life. Crystal clear sound quality.",
    price: 199.99,
    comparePrice: 299.99,
    category: electronicsId,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500"
    ],
    stock: 50,
    sku: "WHP-001",
    brand: "AudioTech",
    rating: 4.5,
    numReviews: 128,
    isFeatured: true,
    isActive: true,
    tags: ["featured", "electronics", "audio"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Smart Watch Ultra",
    slug: "smart-watch-ultra",
    description: "Advanced fitness tracking, heart rate monitoring, GPS, and 7-day battery life. Water resistant up to 50m.",
    price: 349.99,
    comparePrice: 449.99,
    category: electronicsId,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500"
    ],
    stock: 35,
    sku: "SWU-001",
    brand: "TechWear",
    rating: 4.7,
    numReviews: 89,
    isFeatured: true,
    isActive: true,
    tags: ["featured", "electronics", "wearable"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Premium Leather Jacket",
    slug: "premium-leather-jacket",
    description: "Genuine leather jacket with modern fit. Perfect for all seasons. Available in multiple colors.",
    price: 299.99,
    comparePrice: 499.99,
    category: fashionId,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=500"
    ],
    stock: 25,
    sku: "PLJ-001",
    brand: "StyleCo",
    rating: 4.8,
    numReviews: 67,
    isFeatured: true,
    isActive: true,
    tags: ["featured", "fashion", "outerwear"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Designer Sunglasses",
    slug: "designer-sunglasses",
    description: "UV400 protection with polarized lenses. Lightweight titanium frame. Comes with premium case.",
    price: 149.99,
    comparePrice: 249.99,
    category: fashionId,
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    ],
    stock: 60,
    sku: "DSG-001",
    brand: "VisionLux",
    rating: 4.6,
    numReviews: 94,
    isFeatured: false,
    isActive: true,
    tags: ["fashion", "accessories"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Modern Table Lamp",
    slug: "modern-table-lamp",
    description: "Minimalist design with adjustable brightness. Touch control and USB charging port. Energy efficient LED.",
    price: 79.99,
    comparePrice: 129.99,
    category: homeId,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500"
    ],
    stock: 45,
    sku: "MTL-001",
    brand: "HomeBright",
    rating: 4.4,
    numReviews: 52,
    isFeatured: true,
    isActive: true,
    tags: ["featured", "home", "lighting"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Ceramic Vase Set",
    slug: "ceramic-vase-set",
    description: "Set of 3 handcrafted ceramic vases. Perfect for modern home decor. Various sizes included.",
    price: 59.99,
    comparePrice: 89.99,
    category: homeId,
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500",
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500"
    ],
    stock: 30,
    sku: "CVS-001",
    brand: "ArtisanHome",
    rating: 4.3,
    numReviews: 38,
    isFeatured: false,
    isActive: true,
    tags: ["home", "decor"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Wireless Keyboard & Mouse",
    slug: "wireless-keyboard-mouse",
    description: "Ergonomic wireless keyboard and mouse combo. Silent keys, long battery life, and universal compatibility.",
    price: 89.99,
    comparePrice: 139.99,
    category: electronicsId,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500"
    ],
    stock: 70,
    sku: "WKM-001",
    brand: "TechPro",
    rating: 4.5,
    numReviews: 112,
    isFeatured: false,
    isActive: true,
    tags: ["electronics", "accessories"],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Canvas Backpack",
    slug: "canvas-backpack",
    description: "Durable canvas backpack with laptop compartment. Water-resistant and multiple pockets. Perfect for daily use.",
    price: 69.99,
    comparePrice: 99.99,
    category: fashionId,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=500"
    ],
    stock: 55,
    sku: "CBP-001",
    brand: "UrbanGear",
    rating: 4.6,
    numReviews: 76,
    isFeatured: true,
    isActive: true,
    tags: ["featured", "fashion", "bags"],
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// 4. Create Sample Coupon
db.coupons.insertOne({
  code: "WELCOME20",
  discountType: "percentage",
  discountValue: 20,
  minPurchase: 50,
  maxDiscount: 100,
  expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
  usageLimit: 100,
  usedCount: 0,
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
});

print("✅ Sample data inserted successfully!");
print("📧 Admin Login: admin@grabit.com / admin123");
print("🎟️ Coupon Code: WELCOME20 (20% off, min $50)");
