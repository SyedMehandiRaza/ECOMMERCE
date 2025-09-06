import express from "express";
import { protect, protectCustomer } from "../middlewares/authMiddleware.js";
import { createOrder, verifyPayment, getMyOrders, getAllOrders } from "../controllers/orderController.js";

const router = express.Router();

router.post("/create",protect ,createOrder);
router.post("/verify", verifyPayment);
router.get("/my-orders", protect, getMyOrders);
router.get("/all-orders", protect, getAllOrders); // only admin

export default router;
