const mongoose = require('mongoose');
const Product = require('./backend/models/Product');
const Category = require('./backend/models/Category');
require('dotenv').config();

const fixFoodCategory = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected\n');

    // Find all categories with similar names
    const allCategories = await Category.find({});
    console.log('All categories:');
    allCategories.forEach(cat => {
      console.log(`- ${cat.name} (ID: ${cat._id})`);
    });
    console.log('');

    // Find the lowercase category
    const lowercaseCategory = await Category.findOne({ name: 'food & cheating diet' });
    const capitalizedCategory = await Category.findOne({ name: 'Food & Cheating Diet' });

    if (lowercaseCategory && capitalizedCategory) {
      console.log('Found both categories!');
      console.log('Lowercase ID:', lowercaseCategory._id);
      console.log('Capitalized ID:', capitalizedCategory._id);
      console.log('');

      // Update all products from lowercase to capitalized
      const result = await Product.updateMany(
        { category: lowercaseCategory._id },
        { category: capitalizedCategory._id }
      );

      console.log(`✅ Updated ${result.modifiedCount} products to use "Food & Cheating Diet"`);

      // Delete the lowercase category
      await Category.deleteOne({ _id: lowercaseCategory._id });
      console.log('✅ Deleted duplicate lowercase category');
    } else if (lowercaseCategory) {
      // Just update the name
      lowercaseCategory.name = 'Food & Cheating Diet';
      lowercaseCategory.slug = 'food-cheating-diet';
      await lowercaseCategory.save();
      console.log('✅ Updated category name to "Food & Cheating Diet"');
    } else if (capitalizedCategory) {
      console.log('✅ Category "Food & Cheating Diet" already exists and is correct');
    }

    // Verify the fix
    const foodCategory = await Category.findOne({ name: 'Food & Cheating Diet' });
    const products = await Product.find({ category: foodCategory._id });
    console.log(`\n📦 Products now in "Food & Cheating Diet": ${products.length}`);
    products.forEach(p => console.log(`   - ${p.name}`));

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

fixFoodCategory();
