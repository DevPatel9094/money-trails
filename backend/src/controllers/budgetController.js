const Budget = require("../models/budgetModel");

// ➕ Create or Update Budget
exports.setBudget = async (req, res) => {
  try {
    const { categoryId, monthlyBudget } = req.body;

    if (!categoryId || !monthlyBudget) {
      return res.status(400).json({
        success: false,
        message: "Category and budget are required",
      });
    }

    const now = new Date();

    const budget = await Budget.findOneAndUpdate(
      {
        userId: req.user.id,
        categoryId,
        month: now.getMonth(),
        year: now.getFullYear(),
      },
      {
        monthlyBudget,
      },
      { new: true, upsert: true }
    ).populate("categoryId", "categoryName");

    res.status(200).json({
      success: true,
      message: "Budget saved successfully",
      budget,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error saving budget",
      error: error.message,
    });
  }
};


// 📄 Get Budgets (current month)
exports.getBudgets = async (req, res) => {
  try {
    const now = new Date();

    const budgets = await Budget.find({
      userId: req.user.id,
      month: now.getMonth(),
      year: now.getFullYear(),
    }).populate("categoryId", "categoryName");

    res.status(200).json({
      success: true,
      budgets,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching budgets",
      error: error.message,
    });
  }
};


// ❌ Delete Budget (optional)
exports.deleteBudget = async (req, res) => {
  try {
    await Budget.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    res.status(200).json({
      success: true,
      message: "Budget deleted",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting budget",
      error: error.message,
    });
  }
};