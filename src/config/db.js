import mongoose from "mongoose";

import env from "./env.js";

const connectDB = async () => {
  try {
    mongoose.set("strictQuery", true);

    await mongoose.connect(env.MONGO_URI);

    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed");
    throw error;
  }
};

export default connectDB;
