const User = require("../models/userModel");
const Report = require("../models/reportModel");

const bcrypt = require("bcrypt");

const cloudinary = require("../utils/Cloudinary");

exports.adminDashboard = async (req, res) => {

  try {

    // 7 day inactive check
    const now = new Date();
    const users = await User.find({ role: "user" });

    for (let user of users) {

      const diffDays = (now - user.lastLogin) / (1000 * 60 * 60 * 24);

      if (diffDays > 7) {
        user.status = "inactive";
        await user.save();
      }

    }

    const totalUsers = await User.countDocuments({ role: "user" });


    const activeUsers = await User.countDocuments({
      role: "user",
      status: "active"
    });

    const totalReports = await Report.countDocuments();

    res.status(200).json({
      totalUsers,
      activeUsers,
      totalReports
    });

  } catch (error) {

    res.status(500).json({
      message: "Error fetching dashboard data"
    });

  }

};


// ✅ Get Admin Profile
exports.adminProfile = async (req, res) => {
  try {
    const admin = await User.findOne({ role: "admin" });
    res.json(admin);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


// ✅ Update Admin Profile
exports.updateAdmin = async (req, res) => {
  try {

    const updateData = {};
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
    
      updateData.profilePic = result.secure_url;
    }

    const updatedAdmin = await User.findOneAndUpdate(
      { role: "admin" },
      updateData,
      { new: true }
    );

    res.json({
      message: "Profile Updated Successfully",
      user: updatedAdmin,
    });

  } catch (err) {
    res.status(500).json({ message: "Update Failed" });
  }
};

/* Get All Users */
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

/* Delete User */
exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    await User.findByIdAndDelete(id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user" });
  }
};