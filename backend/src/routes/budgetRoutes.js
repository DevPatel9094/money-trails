const express = require("express");
const router = express.Router();
const budgetController = require("../controllers/budgetController");
const { auth } = require("../middlewares/authMiddleware");


router.post("/", auth, budgetController.setBudget);
router.get("/", auth, budgetController.getBudgets);
router.delete("/:id", auth, budgetController.deleteBudget);

module.exports = router;