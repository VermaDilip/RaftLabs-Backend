import dotenv from 'dotenv';

// *============================================|| Environment Variables ||============================================* //
dotenv.config();

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 3000,
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: process.env.DB_PORT || 27017,
  DB_NAME: process.env.DB_NAME || 'food_delivery_db',
  DB_USER: process.env.DB_USER || '',
  DB_PASS: process.env.DB_PASS || '',
  JWT_SECRET: process.env.JWT_SECRET || 'default_secret',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
};

export default env;
