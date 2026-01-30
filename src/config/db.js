import mongoose from 'mongoose';
import env from './env.js';

// *============================================|| Database connection  ||============================================* //
const connectDB = async () => {
  try {
    const mongoURI = env.DB_USER && env.DB_PASS
      ? `mongodb://${env.DB_USER}:${env.DB_PASS}@${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}`
      : `mongodb://${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}`;

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};

export default connectDB;