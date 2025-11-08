const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('Attempting to connect to MongoDB...');
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
      family: 4, // Use IPv4
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    console.error('Connection URI:', process.env.MONGO_URI.replace(/\/\/[^:]+:[^@]+@/, '//<credentials>@')); // Safe logging of URI
    process.exit(1);
  }
};

module.exports = connectDB;