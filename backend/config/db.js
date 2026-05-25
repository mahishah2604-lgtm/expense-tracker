import mongoose from 'mongoose';

export default async function connectDB() {
  try {
    if (!process.env.MONGO_URI) {
      console.warn('MONGO_URI is missing. Add backend/.env before using persistence.');
      return;
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
  }
}
