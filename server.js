import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./routes/config/db.js";
connectDB();
dotenv.config();

import cors from "cors";
import authroutes from "./routes/authroutes.js";
import cartroutes from "./routes/cartroutes.js";
import productroutes from "./routes/productroutes.js";

const app=express();
app.use(express.json())
app.use("/api/auth",authroutes);
app.use("/api/cart",cartroutes);
app.use("/api/product",productroutes);

app.get("/health",(req,res)=>{
    res.send("Server is running");
});

const PORT=process.env.PORT ||3000 ;
app.listen(PORT,(req,res)=>{
    console.log("server is running");
})