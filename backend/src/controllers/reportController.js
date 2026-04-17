const Expense = require("../models/expensesModel");
const Report = require("../models/reportModel");

// 📊 Generate Report
exports.generateReport = async (req, res) => {
  try {
    const { fromDate, toDate } = req.body;

    if (!fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "From and To dates are required",
      });
    }

    // 🔹 Fetch expenses in range
    const expenses = await Expense.find({
      userId: req.user.id,
      date: {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      },
    }).populate("categoryId", "categoryName");

    // 🔹 Total Expense
    const totalExpense = expenses.reduce(
      (sum, e) => sum + Number(e.amount),
      0
    );

    // 🔹 Category Breakdown
    const categoryMap = {};

    expenses.forEach((exp) => {
      const catId = exp.categoryId?._id;

      if (!catId) return;

      if (!categoryMap[catId]) {
        categoryMap[catId] = {
          categoryId: catId,
          categoryName: exp.categoryId.categoryName,
          total: 0,
        };
      }

      categoryMap[catId].total += Number(exp.amount);
    });

    const categoryBreakdown = Object.values(categoryMap);

    // 🔹 Save Report (optional)
    const report = await Report.create({
      userId: req.user.id,
      fromDate,
      toDate,
      totalExpense,
      categoryBreakdown,
    });

    res.status(200).json({
      success: true,
      data: {
        totalExpense,
        categoryBreakdown,
        expenses,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error generating report",
      error: error.message,
    });
  }
};

// 📄 Get All Reports
exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: reports,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching reports",
      error: error.message,
    });
  }
};