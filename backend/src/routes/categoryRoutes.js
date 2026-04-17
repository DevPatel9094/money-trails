const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
const { auth } = require("../middlewares/authMiddleware");


// Create
router.post("/add", auth, categoryController.createCategory);

// Get all
router.get("/", auth, categoryController.getCategories);

// Update
router.put("/:id", auth, categoryController.updateCategory);

// Delete
router.delete("/:id", auth, categoryController.deleteCategory);

module.exports = router;