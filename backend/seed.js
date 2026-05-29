const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Review = require('./models/Review');

dotenv.config();

const importData = async () => {
  try {
    await connectDB();
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Review.deleteMany();

    const createdUsers = await User.insertMany([
      { name: 'Admin User', email: 'admin@shopsphere.com', password: 'admin123', role: 'admin' },
      { name: 'John Doe', email: 'user1@shopsphere.com', password: 'user123', role: 'user' },
      { name: 'Jane Doe', email: 'user2@shopsphere.com', password: 'user123', role: 'user' }
    ]);

    const adminUser = createdUsers[0]._id;

    const sampleProducts = [
      // Electronics
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'High-quality wireless headphones with noise cancellation.',
        price: 199.99, comparePrice: 249.99,
        category: 'Electronics', stock: 50, rating: 4.5, numReviews: 12,
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80']
      },
      {
        name: '4K Ultra HD Smart TV',
        description: '55-inch 4K UHD Smart TV with vibrant colors and smart features.',
        price: 499.99, comparePrice: 599.99,
        category: 'Electronics', stock: 15, rating: 4.8, numReviews: 30,
        images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80']
      },
      {
        name: 'Smartphone Pro Max',
        description: 'Latest model with advanced camera and long-lasting battery.',
        price: 999.99,
        category: 'Electronics', stock: 25, rating: 4.9, numReviews: 85,
        images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80']
      },
      // Fashion
      {
        name: 'Men\'s Casual T-Shirt',
        description: 'Comfortable cotton t-shirt for everyday wear.',
        price: 19.99, comparePrice: 29.99,
        category: 'Fashion', stock: 100, rating: 4.2, numReviews: 15,
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80']
      },
      {
        name: 'Women\'s Running Shoes',
        description: 'Lightweight and breathable running shoes.',
        price: 89.99, comparePrice: 110.00,
        category: 'Fashion', stock: 40, rating: 4.6, numReviews: 22,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80']
      },
      {
        name: 'Classic Leather Jacket',
        description: 'Stylish genuine leather jacket for men.',
        price: 149.99,
        category: 'Fashion', stock: 20, rating: 4.7, numReviews: 8,
        images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80']
      },
      // Home
      {
        name: 'Ceramic Coffee Mug',
        description: 'Handcrafted ceramic mug, perfect for morning coffee.',
        price: 14.99,
        category: 'Home', stock: 60, rating: 4.8, numReviews: 45,
        images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80']
      },
      {
        name: 'Luxury Bed Sheets Set',
        description: '1000 thread count Egyptian cotton bed sheets.',
        price: 120.00, comparePrice: 150.00,
        category: 'Home', stock: 35, rating: 4.9, numReviews: 120,
        images: ['https://images.unsplash.com/photo-1522771731470-410c81216a69?w=800&q=80']
      },
      {
        name: 'Modern Table Lamp',
        description: 'Minimalist table lamp with adjustable brightness.',
        price: 45.00,
        category: 'Home', stock: 25, rating: 4.3, numReviews: 18,
        images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80']
      },
      // Sports
      {
        name: 'Yoga Mat',
        description: 'Non-slip, eco-friendly yoga mat with alignment lines.',
        price: 29.99, comparePrice: 39.99,
        category: 'Sports', stock: 80, rating: 4.5, numReviews: 60,
        images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&q=80']
      },
      {
        name: 'Adjustable Dumbbells',
        description: 'Set of two adjustable dumbbells up to 50 lbs each.',
        price: 199.99,
        category: 'Sports', stock: 10, rating: 4.8, numReviews: 210,
        images: ['https://images.unsplash.com/photo-1586401100295-7a8096fd231a?w=800&q=80']
      },
      {
        name: 'Tennis Racket Pro',
        description: 'Professional grade tennis racket for competitive play.',
        price: 149.99, comparePrice: 180.00,
        category: 'Sports', stock: 15, rating: 4.6, numReviews: 32,
        images: ['https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=80']
      }
    ];

    await Product.insertMany(sampleProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
