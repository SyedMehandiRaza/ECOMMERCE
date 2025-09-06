import express from "express";
import {  loginUser } from "../controllers/authController.js";

const router = express.Router();

// router.post("/register", registerUser);  // Admin or anyone can register (for now)
router.post("/login", loginUser);

export default router;
