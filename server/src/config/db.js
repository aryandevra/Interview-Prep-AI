import mongoose from 'mongoose';
import env from './env.js';
import { DB_APPNAME, DB_NAME } from '../constants/index.js';

/**
 * @name connectDB
 * @desc Connect to MongoDB
 * @returns {Promise<void>}
 */
const connectDB = async () => {
  try {
    const mongoUri = new URL(env.MONGO_URI);
    if (!mongoUri.pathname || mongoUri.pathname === '/') {
      mongoUri.pathname = `/${DB_NAME}`;
    }
    mongoUri.searchParams.set('appName', DB_APPNAME);

    const conn = await mongoose.connect(mongoUri.toString());
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;
