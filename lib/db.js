import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI;

if(!MONGO_URI) {
  throw new Error('MONGO_URI is missing');
}

export async function connectToDB() {
  try {
    const conn =await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB ${conn}`);
    return conn;
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    throw new Error('Database connection failed');
  }
}



