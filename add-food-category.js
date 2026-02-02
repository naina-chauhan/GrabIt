const mongoose = require('mongoose');
const Category = require('./backend/models/Category');
require('dotenv').config();

const addFoodCategory = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Check if category already exists
    const existingCategory = await Category.findOne({ name: 'Food & Cheating Diet' });
    
    if (existingCategory) {
      console.log('Category "Food & Cheating Diet" already exists!');
      console.log('Category ID:', existingCategory._id);
    } else {
      // Create the category
      const category = await Category.create({
        name: 'Food & Cheating Diet',
        description: 'Delicious food items and cheat meal treats',
        slug: 'food-cheating-diet',
        isActive: true
      });
      
      console.log('✅ Category "Food & Cheating Diet" created successfully!');
      console.log('Category ID:', category._id);
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

addFoodCategory();
