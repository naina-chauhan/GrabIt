const mongoose = require('mongoose');
const Product = require('./backend/models/Product');
const Category = require('./backend/models/Category');
require('dotenv').config();

const addFoodProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected\n');

    // Find the Food & Cheating Diet category
    const foodCategory = await Category.findOne({ name: 'Food & Cheating Diet' });
    
    if (!foodCategory) {
      console.log('❌ Category "Food & Cheating Diet" not found!');
      process.exit(1);
    }

    console.log('✅ Category found:', foodCategory.name);
    console.log('Category ID:', foodCategory._id);
    console.log('');

    // Food products to add
    const foodProducts = [
      {
        name: 'Pizza',
        description: 'Delicious cheesy pizza with your favorite toppings',
        price: 534,
        stock: 150,
        category: foodCategory._id,
        images: ['https://upload.wikimedia.org/wikipedia/commons/9/91/Pizza_3007395.jpg'],
        slug: 'pizza',
        isActive: true,
        isFeatured: false
      },
      {
        name: 'Burger',
        description: 'Juicy beef burger with fresh vegetables',
        price: 299,
        stock: 100,
        category: foodCategory._id,
        images: ['https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'],
        slug: 'burger',
        isActive: true,
        isFeatured: false
      },
      {
        name: 'French Fries',
        description: 'Crispy golden french fries',
        price: 149,
        stock: 200,
        category: foodCategory._id,
        images: ['https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500'],
        slug: 'french-fries',
        isActive: true,
        isFeatured: false
      },
      {
        name: 'Ice Cream',
        description: 'Creamy vanilla ice cream',
        price: 199,
        stock: 80,
        category: foodCategory._id,
        images: ['https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500'],
        slug: 'ice-cream',
        isActive: true,
        isFeatured: false
      },
      {
        name: 'Chocolate Cake',
        description: 'Rich chocolate cake with frosting',
        price: 450,
        stock: 50,
        category: foodCategory._id,
        images: ['https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500'],
        slug: 'chocolate-cake',
        isActive: true,
        isFeatured: false
      }
    ];

    console.log('Adding food products...\n');

    for (const productData of foodProducts) {
      // Check if product already exists
      const existing = await Product.findOne({ name: productData.name });
      
      if (existing) {
        console.log(`⚠️  ${productData.name} already exists, updating...`);
        existing.category = foodCategory._id;
        existing.price = productData.price;
        existing.stock = productData.stock;
        existing.description = productData.description;
        existing.images = productData.images;
        await existing.save();
        console.log(`✅ Updated ${productData.name}`);
      } else {
        const product = await Product.create(productData);
        console.log(`✅ Created ${product.name} - ₹${product.price}`);
      }
    }

    // Show all food products
    const allFoodProducts = await Product.find({ category: foodCategory._id });
    console.log(`\n📦 Total food products: ${allFoodProducts.length}`);
    allFoodProducts.forEach(p => {
      console.log(`   - ${p.name} (₹${p.price})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

addFoodProducts();
