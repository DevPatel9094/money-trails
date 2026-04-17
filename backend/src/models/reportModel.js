const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  fromDate: {
    type: Date,
    required: true,
  },

  toDate: {
    type: Date,
    required: true,
  },

  totalExpense: {
    type: Number,
    required: true,
  },

  

}, { timestamps: true });

module.exports = mongoose.model("Report", reportSchema);