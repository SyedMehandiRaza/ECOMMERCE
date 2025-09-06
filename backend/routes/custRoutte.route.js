import express from "express";
import {
  signupCustomer,
  loginCustomer,
  updateAddress,
} from "../controllers/custAuth.controller.js";
import { protectCustomer } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/signup", signupCustomer);
router.post("/login", loginCustomer);
router.put("/address", protectCustomer, updateAddress);

export default router;
