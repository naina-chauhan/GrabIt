const mongoose = require('mongoose');
const User = require('./backend/models/User');
require('dotenv').config();

const checkAdminPermissions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected\n');

    // Find admin user
    const admin = await User.findOne({ email: 'admin@grabit.com' });
    
    if (!admin) {
      console.log('❌ Admin user not found!');
      process.exit(1);
    }

    console.log('Admin User Details:');
    console.log('==================');
    console.log('Name:', admin.name);
    console.log('Email:', admin.email);
    console.log('Role:', admin.role);
    console.log('Is Blocked:', admin.isBlocked);
    console.log('');

    // Check if role is correct
    if (admin.role !== 'admin') {
      console.log('⚠️  Role is not "admin", fixing...');
      admin.role = 'admin';
      await admin.save();
      console.log('✅ Admin role updated!');
    } else {
      console.log('✅ Admin role is correct!');
    }

    // Check if blocked
    if (admin.isBlocked) {
      console.log('⚠️  Admin account is blocked, unblocking...');
      admin.isBlocked = false;
      await admin.save();
      console.log('✅ Admin account unblocked!');
    } else {
      console.log('✅ Admin account is not blocked!');
    }

    console.log('\n✅ Admin permissions verified!');
    console.log('\nYou can now:');
    console.log('- Create products');
    console.log('- Create categories');
    console.log('- Delete products');
    console.log('- Delete categories');
    console.log('- Manage orders');
    console.log('- Manage users');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkAdminPermissions();
