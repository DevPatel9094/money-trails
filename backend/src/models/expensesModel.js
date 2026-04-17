const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  title: {   // ✅ NEW FIELD
    type: String,
    required: true,
    trim: true
  },

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true
  },

  amount: {
    type: Number,
    required: true
  },

  date: {
    type: Date,
    default: Date.now
  },

  note: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Expense", expenseSchema);