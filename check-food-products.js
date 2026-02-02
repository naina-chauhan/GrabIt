const mongoose = require('mongoose');
const Product = require('./backend/models/Product');
const Category = require('./backend/models/Category');
require('dotenv').config();

const checkFoodProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected\n');

    // Find the Food & Cheating Diet category
    const foodCategory = await Category.findOne({ name: 'Food & Cheating Diet' });
    
    if (!foodCategory) {
      console.log('❌ Category "Food & Cheating Diet" not found!');
      process.exit(1);
    }

    console.log('✅ Category found:');
    console.log('   Name:', foodCategory.name);
    console.log('   ID:', foodCategory._id);
    console.log('   Slug:', foodCategory.slug);
    console.log('   Active:', foodCategory.isActive);
    console.log('');

    // Find products with this category
    const products = await Product.find({ category: foodCategory._id }).populate('category', 'name');
    
    console.log(`📦 Products in "Food & Cheating Diet" category: ${products.length}`);
    console.log('');

    if (products.length > 0) {
      products.forEach((product, index) => {
        console.log(`${index + 1}. ${product.name}`);
        console.log(`   Category: ${product.category?.name || 'N/A'}`);
        console.log(`   Price: ₹${product.price}`);
        console.log(`   Active: ${product.isActive}`);
        console.log('');
      });
    } else {
      console.log('⚠️  No products found with this category!');
      console.log('');
      
      // Show all products to help debug
      const allProducts = await Product.find().populate('category', 'name');
      console.log(`Total products in database: ${allProducts.length}`);
      console.log('');
      console.log('All products:');
      allProducts.forEach((product, index) => {
        console.log(`${index + 1}. ${product.name} - Category: ${product.category?.name || 'N/A'} (ID: ${product.category?._id || 'N/A'})`);
      });
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkFoodProducts();
