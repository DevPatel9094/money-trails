const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },

  monthlyBudget: {
    type: Number,
    required: true,
  },

  month: {
    type: Number, // 0–11
    required: true,
  },

  year: {
    type: Number,
    required: true,
  },

}, { timestamps: true });

// ✅ Prevent duplicate budget for same month/category/user
budgetSchema.index({ userId: 1, categoryId: 1, month: 1, year: 1 }, { unique: true });

module.exports = mongoose.model("Budget", budgetSchema);