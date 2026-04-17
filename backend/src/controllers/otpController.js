const Otp = require("../models/otpModel");
const User = require("../models/userModel");
const mailSend = require("../utils/MailSender");
const bcrypt = require("bcrypt");
exports.sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (user) {
      return res.status(409).json({
        message: "User already exists"
      });
    }


    let otp = Math.floor(100000 + Math.random() * 900000).toString();
    // hash OTP
    const hashedOtp = await bcrypt.hash(otp, 10);

    // store OTP
    await Otp.create({
      email,
      otp: hashedOtp,
      expiresAt: Date.now() + 2 * 60 * 1000 // 2 mins
    });

    // send email
    await mailSend(email, "Your OTP", `Your OTP is ${otp}`);

    res.status(200).json({
      message: "OTP sent successfully"
    });

  } catch (err) {
    res.status(500).json({ message: "Error sending OTP" });
  }
};