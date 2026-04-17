const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");
const { auth } = require("../middlewares/authMiddleware");

// Generate report
router.post("/generate", auth, reportController.generateReport);

// Get all reports
router.get("/", auth, reportController.getReports);

module.exports = router;