import mongoose from "mongoose";
import dotenv from "dotenv";



dotenv.config();

async function dbConnect() {
  const dbUrl = process.env.DATABASE_URL || "mongodb://localhost:27017/defaultdb";
    try {
        await mongoose.connect(dbUrl);
        
    } catch (error) {
        console.log(error)
    }

}
export default dbConnect;