import Category from "../models/Category.model.js";
import SubCategory from "../models/SubCategory.model.js";



// ✅ Create Category
export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) return res.status(400).json({ message: "Category name is required" });

    const existing = await Category.findOne({ name });
    if (existing) return res.status(400).json({ message: "Category already exists" });

    const category = await Category.create({ name });
    res.status(201).json({ message: "Category created", category });
  } catch (error) {
    
    res.status(500).json({ message: error.message  });
  }
};

// ✅ Get All Categories
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Create SubCategory (linked to a category)
export const createSubCategory = async (req, res) => {
  try {
    const { name, categoryId } = req.body;

    if (!name || !categoryId) return res.status(400).json({ message: "Name and category ID required" });

    const category = await Category.findById(categoryId);
    if (!category) return res.status(404).json({ message: "Category not found" });

    const subCategory = await SubCategory.create({ name, category: categoryId });
    res.status(201).json({ message: "SubCategory created", subCategory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get all SubCategories with category name
export const getAllSubCategories = async (req, res) => {
  try {
    const subCategories = await SubCategory.find().populate("category", "name").sort({ name: 1 });
    res.status(200).json(subCategories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    res.status(200).json(category);
  } catch (err) {
    res.status(500).json({ error: "Failed to update category" });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete category" });
  }
};


export const updateSubCategory = async (req, res) => {
  try {
    const { name, category } = req.body;
    const subCategory = await SubCategory.findByIdAndUpdate(
      req.params.id,
      { name, category },
      { new: true }
    );
    res.status(200).json(subCategory);
  } catch (err) {
    res.status(500).json({ error: "Failed to update subcategory" });
  }
};

export const deleteSubCategory = async (req, res) => {
  try {
    await SubCategory.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "SubCategory deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete subcategory" });
  }
};


export const getSubcategoriesByCategoryId = async (req, res) => {
  const { categoryId } = req.params;

  try {
    const subcategories = await SubCategory.find({ category: categoryId });
    res.status(200).json(subcategories);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch subcategories" });
  }
};

