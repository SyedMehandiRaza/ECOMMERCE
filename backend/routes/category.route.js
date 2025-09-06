// import express from "express";
// import { createCategory, getAllCategories, createSubCategory, getAllSubCategories, updateCategory, deleteCategory, updateSubCategory, deleteSubCategory, getSubcategoriesByCategoryId } from "../controllers/category.controller.js";

// import { protect } from "../middlewares/authMiddleware.js";

// const router = express.Router();

// // ✅ Add category (admin only if needed)
// router.post("/category", protect, createCategory);

// // ✅ Add subcategory
// router.post("/subcategory", protect, createSubCategory);

// // ✅ Get categories
// router.get("/categories", getAllCategories);

// // ✅ Get subcategories (with category names)
// router.get("/subcategories", getAllSubCategories);

// router.get("/category/:categoryId", getSubcategoriesByCategoryId)

// router.put("/category/:id", updateCategory);
// router.delete("/category/:id", deleteCategory);
// router.put("/subcategory/:id", updateSubCategory);
// router.delete("/subcategory/:id", deleteSubCategory);

// export default router;















import express from "express";
import {
  createCategory,
  getAllCategories,
  createSubCategory,
  getAllSubCategories,
  updateCategory,
  deleteCategory,
  updateSubCategory,
  deleteSubCategory,
  getSubcategoriesByCategoryId,
} from "../controllers/category.controller.js";

import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ Create
router.post("/category", protect, createCategory);
router.post("/subcategory", protect, createSubCategory);

// ✅ Get
router.get("/categories", getAllCategories);
router.get("/subcategories", getAllSubCategories);
router.get("/category/:categoryId/subcategories", getSubcategoriesByCategoryId); // updated

// ✅ Update
router.put("/category/:id", protect, updateCategory);
router.put("/subcategory/:id", protect, updateSubCategory);

// ✅ Delete
router.delete("/category/:id", protect, deleteCategory);
router.delete("/subcategory/:id", protect, deleteSubCategory);

export default router;
