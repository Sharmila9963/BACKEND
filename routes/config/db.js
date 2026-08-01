import mongoose from "mongoose";

export const connectDB=async()=>{
    try{
        const con=await mongoose.connect(process.env.MONGO_URL);
        console.log(`☑️ MongoDB connected: ${con.connection.host}`);
    }catch(error){
        console.log(`❌ DB connection failed: ${error.message}`);
        process.exit(1);
    }
}