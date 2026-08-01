import express from "express"
import { addcartItem, getcartItem, deletecartItem } from "../controllers/cartcontroller.js";

const router=express.Router();

router.post("/addcartItem",addcartItem)
router.get("/getcartItem",getcartItem)
router.delete("/deletecartItem",deletecartItem)

export default router;