import mongoose from "mongoose";
import env from "./env.js";

// *============================================|| Database connection  ||============================================* //
const connectDB = async () => {
  try {
    const mongoURI =
      `${env.DB_PROTOCOL}://${env.DB_USER}:${env.DB_PASS}` +
      `@${env.DB_HOST}/${env.DB_NAME}?${env.DB_OPTIONS}`;

    await mongoose.connect(mongoURI);

    console.log("MongoDB Atlas connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
