import connectDB from './src/config/database.js';
import dotenv from 'dotenv';

dotenv.config();

// Initialize database connection on app start
connectDB();

// Export for use in index.js if needed
export default connectDB;
