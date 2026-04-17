const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },

    categoryName: {
        type: String,
        required: true
    },

}, { timestamps: true });

module.exports = mongoose.model("Category", categorySchema);