const Category = require("../models/categoryModel");


// ➕ Create Category
exports.createCategory = async (req, res) => {
  try {
    let { categoryName } = req.body;

    // 🔹 Validation
    if (!categoryName || !categoryName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    // 🔹 Normalize (trim + lowercase)
    const normalizedName = categoryName.trim().toLowerCase();

    // 🔹 Check duplicate (case-insensitive)
    const existing = await Category.findOne({
      userId: req.user.id,
      categoryName: normalizedName
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      });
    }

    // 🔹 Create category
    const category = await Category.create({
      userId: req.user.id,
      categoryName: categoryName.trim(),
      categoryNameLower: normalizedName // ✅ important
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating category",
      error: error.message,
    });
  }
};


// 📄 Get All Categories (for logged-in user)
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching categories",
      error: error.message,
    });
  }
};



// ❌ Delete Category
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting category",
      error: error.message,
    });
  }
};



// ✏️ Update Category (Optional)
exports.updateCategory = async (req, res) => {
  try {
    const { categoryName } = req.body;

    const category = await Category.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      { categoryName },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating category",
      error: error.message,
    });
  }
};