import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  getProductsBySeller,
  updateProduct,
} from "../controllers/product.controller.js";

import upload, { multerErrorHandler } from "../middlewares/uploadMiddleware.js";
import   { protect, validateObjectId } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Only seller can create product
// router.post("/add", protect, upload.single("image"), createProduct);
router.post(
  "/add",
  protect,
  upload.single("image"),
  createProduct
);

router.get("/seller", protect, getProductsBySeller);

router.get("/", getAllProducts);
router.get("/:id",validateObjectId, getProductById);
// router.get("/test", (req, res) => {
//   res.send("Product route is working!");
// });
router.put("/update/:id", protect, upload.single("image"), updateProduct);

export default router;
