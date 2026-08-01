import express from "express";
import { getProduct, addProduct, updateProduct, deleteProduct } from "../controllers/productcontroller.js";
const router=express.Router();

router.get("/getProduct",getProduct)
router.post("/addProduct",addProduct)
router.put("/updateProduct",updateProduct)
router.delete("/deleteProduct",deleteProduct)

export default router;