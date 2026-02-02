const mongoose = require('mongoose');
require('dotenv').config();

const fixSkuIndex = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected\n');

    const db = mongoose.connection.db;
    const collection = db.collection('products');

    // Get all indexes
    const indexes = await collection.indexes();
    console.log('Current indexes:');
    indexes.forEach(idx => {
      console.log(`- ${idx.name}:`, JSON.stringify(idx.key));
    });
    console.log('');

    // Drop the sku_1 index
    try {
      await collection.dropIndex('sku_1');
      console.log('✅ Dropped old sku_1 index');
    } catch (error) {
      console.log('⚠️  sku_1 index not found or already dropped');
    }

    // Create new sparse unique index
    await collection.createIndex({ sku: 1 }, { unique: true, sparse: true });
    console.log('✅ Created new sparse unique index on sku');

    console.log('\n✅ SKU index fixed! You can now create products without SKU.');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

fixSkuIndex();
