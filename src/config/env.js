import dotenv from "dotenv";
dotenv.config();

// * Load environment variables from .env file and provide defaults where necessary
const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: process.env.PORT || 3000,

  // MongoDB Atlas
  DB_HOST: process.env.DB_HOST,
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  DB_PROTOCOL: process.env.DB_PROTOCOL,
  DB_OPTIONS: process.env.DB_OPTIONS || "retryWrites=true&w=majority",

  JWT_SECRET: process.env.JWT_SECRET || "default_secret",
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
};

export default env;
