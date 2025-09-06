// routes/sellerOrderRoutes.js
import express from "express";
import { getOrdersForSeller, updateProductOrderStatus } from "../controllers/sellerOrder.controller.js";
import { authenticateSeller } from "../middlewares/authMiddleware.js"; // customize as needed

const router = express.Router();

router.get("/", authenticateSeller, getOrdersForSeller);
router.patch("/update-status", authenticateSeller, updateProductOrderStatus);

export default router;
