const express = require("express");
const router = express.Router();

const {
  userRegister,
  userLogin,
  userProfile,     // ✅ correct name
  updateUser,       // ✅ correct name
  sendForgotPasswordOtp,
  verifyForgotPasswordOtp,
  resetPassword
} = require("../controllers/userController");

const { auth } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadImage");


// 🔓 Public Routes
router.post("/register", userRegister);
router.post("/login", userLogin);
router.post("/forgot-password", sendForgotPasswordOtp);
router.post("/verify-otp", verifyForgotPasswordOtp);
router.post("/reset-password", resetPassword);


// 🔒 Protected Routes
router.get("/profile", auth, userProfile);

router.put(
  "/profile",
  auth,
  upload.single("image"),
  updateUser
);

module.exports = router;