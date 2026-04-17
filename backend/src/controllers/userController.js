const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mailSend = require("../utils/MailSender");
const Otp = require("../models/otpModel");


require("dotenv").config();

exports.userRegister = async (req, res) => {
    try {
        const { name, email, password, otp } = req.body;

        if (!name || !email || !password || !otp) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // find latest OTP
        const otpRecord = await Otp.findOne({ email }).sort({ createdAt: -1 });

        if (!otpRecord) {
            return res.status(400).json({
                message: "OTP not found"
            });
        }

        // check expiry
        if (otpRecord.expiresAt < Date.now()) {
            return res.status(400).json({
                message: "OTP expired"
            });
        }

        // compare OTP
        const isMatch = await bcrypt.compare(otp, otpRecord.otp);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        // hash password
        const encryptedPassword = await bcrypt.hash(password, 10);

        // create user
        const user = await User.create({
            name,
            email,
            password: encryptedPassword
        });
        await mailSend(user.email, `Welcome ${user.name}`, "Money Trails - You are successfully registered");


        res.status(201).json({
            message: "User registered successfully",
            data: user
        });

    } catch (error) {
        res.status(500).json({
            message: "Error while registering user"
        });
    }
};


exports.userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "email and password required"
            })
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                message: "user does not registered"
            })
        }
        const matchedUser = await bcrypt.compare(password, user.password);

        if (!matchedUser) {
            return res.status(401).json({
                message: "Password does not matched"
            })
        } else {

            user.status = "active";
            user.lastLogin = new Date();
            let savedUser = await user.save();

            let token = jwt.sign({ id: savedUser._id, role: savedUser.role }, process.env.JWT_SECRET, { expiresIn: "3h" });

            return res.status(200).json({
                message: `${user.role} logged in successfully`,
                role: savedUser.role,
                token: token
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error while logged in user"
        })
    }
}

const cloudinary = require("cloudinary").v2;

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });
        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

exports.updateUserProfile = async (req, res) => {
    try {
        const { name, email } = req.body;
        const user = await User.findById(req.user.id).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });

        if (name) user.name = name;
        if (email) user.email = email;

        await user.save();
        res.status(200).json({ message: "Profile updated", user });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

exports.uploadProfilePhoto = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: "No image provided" });
        const user = await User.findById(req.user.id).select("-password");
        if(!user) return res.status(404).json({ message: "User not found" });

        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: "money_trails/profiles"
        });

        user.profilePic = result.secure_url;
        await user.save();

        res.status(200).json({ message: "Profile photo updated", user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};








// ✅ Get User Profile
exports.userProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


exports.updateUser = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file); // 👈 check this

    const updateData = {};

    if (req.body.name) {
      updateData.name = req.body.name;
    }

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path);
      updateData.profilePic = result.secure_url;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true }
    ).select("-password");

    res.json({
      message: "User updated successfully",
      user: updatedUser,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update Failed" });
  }
};

// ✅ Send Forgot Password OTP
exports.sendForgotPasswordOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Hash OTP
    const hashedOtp = await bcrypt.hash(otp, 10);

    // Save/Update OTP in DB
    await Otp.findOneAndUpdate(
      { email },
      { 
        otp: hashedOtp, 
        expiresAt: new Date(Date.now() + 2 * 60 * 1000) // 2 mins expiry
      },
      { upsert: true, new: true }
    );

    // Send Mail
    await mailSend(email, "Password Reset OTP", `Your OTP for password reset is ${otp}. Valid for 10 minutes.`);

    res.status(200).json({ message: "OTP sent to your email" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error sending OTP" });
  }
};

// ✅ Verify Forgot Password OTP
exports.verifyForgotPasswordOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    const otpRecord = await Otp.findOne({ email }).sort({ createdAt: -1 });

    if (!otpRecord) {
      return res.status(400).json({ message: "OTP not found" });
    }

    if (otpRecord.expiresAt < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    const isMatch = await bcrypt.compare(otp, otpRecord.otp);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    res.status(200).json({ message: "OTP verified successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error verifying OTP" });
  }
};

// ✅ Reset Password
exports.resetPassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and New Password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    await user.save();

    // Delete the OTP after successful reset
    await Otp.deleteOne({ email });

    res.status(200).json({ message: "Password reset successful" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error resetting password" });
  }
};
