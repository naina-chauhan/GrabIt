const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./backend/models/User');

const testLogin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const email = 'admin@grabit.com';
    const password = 'admin123';

    const user = await User.findOne({ email });

    if (!user) {
      console.log('❌ User not found!');
      process.exit(1);
    }

    console.log('\n=================================');
    console.log('User Found:');
    console.log('=================================');
    console.log('Name:', user.name);
    console.log('Email:', user.email);
    console.log('Role:', user.role);
    console.log('Password Hash:', user.password.substring(0, 20) + '...');
    console.log('=================================\n');

    // Test password match
    const isMatch = await user.matchPassword(password);
    
    if (isMatch) {
      console.log('✅ Password matches! Login should work.');
    } else {
      console.log('❌ Password does NOT match!');
      console.log('Resetting password...');
      
      user.password = password;
      await user.save();
      
      console.log('✅ Password reset complete!');
    }

    console.log('\n=================================');
    console.log('Test Login Credentials:');
    console.log('=================================');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('=================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

testLogin();
