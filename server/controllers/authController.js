import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { _id: user._id, role: user.role },
      process.env.JWT_KEY,
      { expiresIn: "10d" }
    );

    res.status(200).json({
      success: true,
      token,
      user: { _id: user._id, name: user.name, role: user.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, error: "Server error" });
  }
};

const verify = (req, res) => {
  res.status(200).json({ success: true, user: req.user });
};

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, error: "Current password is incorrect" });
    }

    if (newPassword.length < 4) {
      return res.status(400).json({ success: false, error: "New password must be at least 4 characters" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, error: "No account found with this email" });
    }
    const resetToken = jwt.sign(
      { _id: user._id, purpose: "reset" },
      process.env.JWT_KEY,
      { expiresIn: "1h" }
    );
    return res.status(200).json({
      success: true,
      message: "Password reset token generated",
      resetToken,
      hint: "In production, send this via email. For now, use it directly.",
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ success: false, error: "Token and new password required" });
    }
    const decoded = jwt.verify(token, process.env.JWT_KEY);
    if (!decoded || decoded.purpose !== "reset") {
      return res.status(400).json({ success: false, error: "Invalid or expired reset token" });
    }
    if (newPassword.length < 4) {
      return res.status(400).json({ success: false, error: "Password must be at least 4 characters" });
    }
    const user = await User.findById(decoded._id);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    return res.status(200).json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }
    if (email && email !== user.email) {
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ success: false, error: "Email already in use" });
      }
      user.email = email;
    }
    if (name) user.name = name;
    await user.save();
    return res.status(200).json({ success: true, user: { _id: user._id, name: user.name, role: user.role } });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

export { login, verify, changePassword, forgotPassword, resetPassword, updateProfile };
