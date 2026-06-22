import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

export const connectDB = async () => {
  if (!MONGO_URI) throw new Error("Missing MONGO_URI");

  if (mongoose.connection.readyState >= 1) return;

  await mongoose.connect(MONGO_URI);
};