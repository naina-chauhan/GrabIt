const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./backend/models/User');
const Category = require('./backend/models/Category');
const Product = require('./backend/models/Product');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@grabit.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Admin user created');

    // Create categories
    const categories = await Category.insertMany([
      { name: 'Beauty & Personal Care', slug: 'beauty-personal-care', isActive: true },
      { name: 'Fashion & Clothing', slug: 'fashion-clothing', isActive: true },
      { name: 'Sports & Fitness', slug: 'sports-fitness', isActive: true },
      { name: 'Electronics & Gadgets', slug: 'electronics-gadgets', isActive: true },
      { name: 'Home Decoration', slug: 'home-decoration', isActive: true },
      { name: 'Kitchen & Dining', slug: 'kitchen-dining', isActive: true }
    ]);
    console.log('Categories created');

    // Create sample products
    const products = [];
    const categoryMap = {
      'Beauty & Personal Care': categories[0]._id,
      'Fashion & Clothing': categories[1]._id,
      'Sports & Fitness': categories[2]._id,
      'Electronics & Gadgets': categories[3]._id,
      'Home Decoration': categories[4]._id,
      'Kitchen & Dining': categories[5]._id
    };

    // Sample products for each category
    const productData = [
      { name: 'Moisturizing Face Cream', category: 'Beauty & Personal Care', price: 599, comparePrice: 899, stock: 50 },
      { name: 'Lipstick Set', category: 'Beauty & Personal Care', price: 799, comparePrice: 1299, stock: 30 },
      { name: 'Cotton T-Shirt', category: 'Fashion & Clothing', price: 499, comparePrice: 799, stock: 100 },
      { name: 'Denim Jeans', category: 'Fashion & Clothing', price: 1299, comparePrice: 1999, stock: 75 },
      { name: 'Yoga Mat', category: 'Sports & Fitness', price: 899, comparePrice: 1499, stock: 40 },
      { name: 'Dumbbells Set', category: 'Sports & Fitness', price: 1999, comparePrice: 2999, stock: 25 },
      { name: 'Wireless Earbuds', category: 'Electronics & Gadgets', price: 2499, comparePrice: 3999, stock: 60 },
      { name: 'Smart Watch', category: 'Electronics & Gadgets', price: 4999, comparePrice: 7999, stock: 35 },
      { name: 'Wall Clock', category: 'Home Decoration', price: 699, comparePrice: 1199, stock: 45 },
      { name: 'Photo Frame', category: 'Home Decoration', price: 399, comparePrice: 699, stock: 80 },
      { name: 'Non-Stick Pan', category: 'Kitchen & Dining', price: 899, comparePrice: 1499, stock: 55 },
      { name: 'Dinner Set', category: 'Kitchen & Dining', price: 2499, comparePrice: 3999, stock: 30 }
    ];

    for (let i = 0; i < productData.length; i++) {
      const item = productData[i];
      const slug = item.name.toLowerCase().replace(/\s+/g, '-');
      products.push({
        name: item.name,
        slug: slug,
        sku: `SKU-${1000 + i}`,
        description: `High quality ${item.name.toLowerCase()} for your needs`,
        price: item.price,
        comparePrice: item.comparePrice,
        category: categoryMap[item.category],
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'],
        stock: item.stock,
        rating: 4.5,
        numReviews: 10
      });
    }

    await Product.insertMany(products);
    console.log(`${products.length} products created`);

    console.log('\n✅ Database seeded successfully!');
    console.log('Admin credentials:');
    console.log('Email: admin@grabit.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
