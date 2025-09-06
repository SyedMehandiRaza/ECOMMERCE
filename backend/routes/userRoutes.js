import express from "express";
import { createUser } from "../controllers/userController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ Only Admin & Sub-Admin can create new users
router.post(
  "/create",
  protect,                      // ✅ Checks JWT token
  authorizeRoles("admin", "sub-admin"), // ✅ Checks role
  createUser
);

export default router;
