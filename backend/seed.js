require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const productsData = require('./data/products');

const seedData = async () => {
  try {
    await connectDB();

    // Optional: Clear existing data if you want fresh DB
    // await User.deleteMany({});
    // await Product.deleteMany({});

    // Create admin user safely
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    
    let admin = await User.findOne({ email: adminEmail });
    if (admin) {
      admin.role = 'admin';
      await admin.save();
      console.log('✅ Admin user updated');
    } else {
      admin = await User.create({
        name: 'Admin User',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      });
      console.log('✅ Admin user created');
    }

    // Create sample regular user
    const userEmail = process.env.USER_EMAIL || 'john@example.com';
    const userPassword = process.env.USER_PASSWORD || 'password123';
    
    let user = await User.findOne({ email: userEmail });
    if (!user) {
      user = await User.create({
        name: 'John Doe',
        email: userEmail,
        password: userPassword,
        role: 'user',
      });
      console.log('✅ Sample user created');
    }

    // Seed products if needed
    if (productsData.length) {
      await Product.deleteMany({});
      await Product.create(productsData);
      console.log(`✅ ${productsData.length} products seeded`);
    }

    console.log('\nTest Credentials:');
    console.log(`Admin: ${adminEmail} / ${adminPassword}`);
    console.log(`User: ${userEmail} / ${userPassword}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
