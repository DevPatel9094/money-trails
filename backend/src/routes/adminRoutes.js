const { adminLogin, adminDashboard, adminProfile, updateAdmin, getAllUsers, deleteUser } = require("../controllers/adminController");
const { auth } = require("../middlewares/authMiddleware");
const adminRoutes = require("express").Router();
const upload = require("../middlewares/uploadImage");



// /* Dashboard */
adminRoutes.get("/dashboard", auth, adminDashboard);


// /* Admin Profile */
adminRoutes.get("/profile", auth, adminProfile);


// /* update & upload image */
adminRoutes.put("/update", auth, upload.single("image"), updateAdmin);

// /* get allusers */
adminRoutes.get("/users", auth, getAllUsers);

// /* delete user */
adminRoutes.delete("/user/:id", auth, deleteUser);


module.exports = adminRoutes;