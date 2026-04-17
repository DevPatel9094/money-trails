const express = require("express");
const router = express.Router();
const expenseController = require("../controllers/expenseController");
const { auth } = require("../middlewares/authMiddleware");


// Create
router.post("/add", auth, expenseController.createExpense);

// Get all
router.get("/", auth, expenseController.getExpenses);

// Get one
router.get("/:id", auth, expenseController.getExpenseById);

// Update
router.put("/:id", auth, expenseController.updateExpense);

// Delete
router.delete("/:id", auth, expenseController.deleteExpense);

module.exports = router;