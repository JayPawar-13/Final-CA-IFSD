const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
  {
    name: 'iPhone 13 Pro',
    brand: 'Apple',
    category: 'Smartphones',
    price: 999.99,
    description: 'Latest iPhone with pro camera system',
    features: [
      { name: 'Screen Size', value: '6.1 inches' },
      { name: 'Storage', value: '128GB' },
      { name: 'Camera', value: 'Triple 12MP' },
      { name: 'Battery', value: '3095 mAh' }
    ],
    image: 'https://example.com/iphone13pro.jpg',
    rating: 4.8,
    numReviews: 245
  },
  {
    name: 'Samsung Galaxy S21',
    brand: 'Samsung',
    category: 'Smartphones',
    price: 799.99,
    description: 'Premium Android smartphone with exceptional camera',
    features: [
      { name: 'Screen Size', value: '6.2 inches' },
      { name: 'Storage', value: '256GB' },
      { name: 'Camera', value: 'Triple 64MP' },
      { name: 'Battery', value: '4000 mAh' }
    ],
    image: 'https://example.com/galaxys21.jpg',
    rating: 4.6,
    numReviews: 189
  },
  {
    name: 'Google Pixel 6',
    brand: 'Google',
    category: 'Smartphones',
    price: 699.99,
    description: 'Pure Android experience with amazing AI features',
    features: [
      { name: 'Screen Size', value: '6.4 inches' },
      { name: 'Storage', value: '128GB' },
      { name: 'Camera', value: 'Dual 50MP' },
      { name: 'Battery', value: '4600 mAh' }
    ],
    image: 'https://example.com/pixel6.jpg',
    rating: 4.7,
    numReviews: 156
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany();
    console.log('Products cleared');

    await Product.insertMany(sampleProducts);
    console.log('Sample products added');

    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();