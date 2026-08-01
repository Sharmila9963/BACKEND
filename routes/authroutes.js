import express from "express";
import { register, login, getProfile } from "../controllers/authcontroller.js";

const router=express.Router();

router.post("/register",register)
router.post("/login",login)
router.get("/getProfile",getProfile)

export default router;