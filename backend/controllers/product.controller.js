import Product from "../models/Product.model.js";
import { z } from "zod";
import Category from "../models/Category.model.js";
import SubCategory from "../models/SubCategory.model.js";

// ✅ Zod Schema Validation
const productSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  price: z.preprocess((val) => Number(val), z.number().positive()),
  stock: z.preprocess((val) => Number(val), z.number().int().min(0)),
  categoryId: z.string().length(24),
  subCategoryId: z.string().length(24),
});

// ✅ Create Product (Seller Only)
// export const createProduct = async (req, res) => {
//   try {

//     console.log("Creating product with data:", req.body);
//     console.log("Uploaded file:", req.file);
    
    
//     if (req.user.role !== "seller") {
//       return res.status(403).json({ message: "Only sellers can create products" });
//     }

//     const parsed = productSchema.parse(req.body);

//     if (!req.file) {
//       return res.status(400).json({ message: "Product image is required" });
//     }

//     // Validate category and subCategory
//     const category = await Category.findById(parsed.categoryId);
//     const subCategory = await SubCategory.findById(parsed.subCategoryId);

//     if (!category || !subCategory) {
//       return res.status(400).json({ message: "Invalid category or subcategory" });
//     }

//     const product = await Product.create({
//       title: parsed.title,
//       description: parsed.description,
//       price: parsed.price,
//       stock: parsed.stock,
//       imageUrl: req.file.path,
//       category: parsed.categoryId,
//       subCategory: parsed.subCategoryId,
//       seller: req.user._id,
//     });

//     res.status(201).json({ message: "Product created", product });


//   }  catch (error) {
//   console.error("❌ Product creation error:", error);
//   if (error.errors) {
//     return res.status(400).json({
//       message: error.errors.map(err => err.message).join(", ")
//     });
//   }
//   res.status(500).json({ message: error.message || "Internal Server Error" });
// }
// };
// controllers/product.controller.js

export const createProduct = async (req, res) => {
  try {
    console.log("Creating product...");
    const {
      title,
      description,
      price,
      stock,
      category,
      subCategory,
    } = req.body;


    // ✅ Ensure file exists
    if (!req.file || !req.file.path) {
      return res.status(400).json({ error: "Product image is required." });
    }

    // ✅ Get seller ID from logged-in user
    const sellerId = req.user.id; // ✅ this works if seller is logged in

    // ✅ Create product with all required fields
    const newProduct = new Product({
      title,
      description,
      price,
      stock,
      category,
      subCategory,
      imageUrl: req.file.path,
      seller: sellerId, // ✅ REQUIRED
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};






// ✅ Get All Products (Optional: Filter by Category/Subcategory)
export const getAllProducts = async (req, res) => {
  try {
    const { categoryId, subCategoryId } = req.query;

    const filter = {};
    if (categoryId) filter.category = categoryId;
    if (subCategoryId) filter.subCategory = subCategoryId;

    const products = await Product.find(filter)
      .populate("category", "name")
      .populate("subCategory", "name")
      .populate("seller", "name email");

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Single Product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category", "name")
      .populate("subCategory", "name")
      .populate("seller", "name email");

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Product (Only by Seller)
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    if (req.user.role !== "seller" || product.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const updates = req.body;

    if (req.file) {
      product.imageUrl = req.file.path;
    }

    product.title = updates.title || product.title;
    product.description = updates.description || product.description;
    product.price = updates.price || product.price;
    product.stock = updates.stock || product.stock;

    if (updates.categoryId) product.category = updates.categoryId;
    if (updates.subCategoryId) product.subCategory = updates.subCategoryId;

    const updated = await product.save();
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// export const getProductsBySeller = async (req, res) => {
//   try {
//     const sellerId = req.user.id; // assuming protect middleware sets req.user

//     const products = await Product.find({ seller: sellerId })
//       .populate("category")
//       .populate("subcategory");

//     res.status(200).json({ success: true, products });
//   } catch (error) {
//     console.error("Error fetching products by seller:", error);
//     res.status(500).json({ success: false, message: "Failed to fetch products." });
//   }
// };
export const getProductsBySeller = async (req, res) => {
  try {
    console.log("came inside get products by seller");
    console.log("User info:", req.user);
if (req.user.role !== "seller") {
  return res.status(403).json({ message: "Only sellers can view their products" });
}

    if (req.user.role !== "seller") {
      return res.status(403).json({ message: "Only sellers can view their products" });
    }
console.log("Fetching products for seller:", req.user._id);
    const products = await Product.find({ seller: req.user._id })
      .populate("category")
      .populate("subCategory");
      console.log("Fetched products for seller:", products);

    res.status(200).json({ products });
  } catch (err) {
    console.error("Error fetching seller products:", err);
    res.status(500).json({ message: "Server error" });
  }
};
