const Expense = require("../models/expensesModel");

// ➕ Create Expense

exports.createExpense = async (req, res) => {
  try {
    let { title, categoryId, amount, date, note } = req.body;

    // 🔹 Validation
    if (!title || !categoryId || !amount) {
      return res.status(400).json({
        success: false,
        message: "Title, category and amount are required",
      });
    }

    const trimmedTitle = title.trim();

    // 🔹 Escape regex (important)
    const escapeRegex = (text) => {
      return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    };

    // 🔹 Case-insensitive duplicate check
    const existingExpense = await Expense.findOne({
      userId: req.user.id,
      title: {
        $regex: `^${escapeRegex(trimmedTitle)}$`,
        $options: "i"
      }
    });

    if (existingExpense) {
      return res.status(400).json({
        success: false,
        message: "Expense already exists",
      });
    }

    // 🔹 Create expense
    const expense = await Expense.create({
      userId: req.user.id,
      title: trimmedTitle,
      categoryId,
      amount,
      date,
      note,
    });

    res.status(201).json({
      success: true,
      message: "Expense created successfully",
      data: expense,
    });

  } catch (error) {
    console.error(error); // 👈 debug
    res.status(500).json({
      success: false,
      message: "Error creating expense",
      error: error.message,
    });
  }
};



// 📄 Get All Expenses
exports.getExpenses = async (req, res) => {
  try {
    const { title, categoryId } = req.query;
    let query = { userId: req.user.id };

    if (title) {
      query.title = { $regex: title, $options: "i" };
    }

    if (categoryId && categoryId !== "All") {
      query.categoryId = categoryId;
    }

    const expenses = await Expense.find(query)
      .populate("categoryId", "categoryName")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching expenses",
      error: error.message,
    });
  }
};



// 🔍 Get Single Expense
exports.getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user.id,
    }).populate("categoryId", "categoryName"); // ✅ FIXED

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching expense",
      error: error.message,
    });
  }
};



// ✏️ Update Expense
exports.updateExpense = async (req, res) => {
  try {
    const { title } = req.body;

    if (title) req.body.title = title.trim(); // ✅ ensure clean title

    const expense = await Expense.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      req.body,
      { new: true, runValidators: true }
    );

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating expense",
      error: error.message,
    });
  }
};



// ❌ Delete Expense
exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting expense",
      error: error.message,
    });
  }
};