import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { login, verify, changePassword, forgotPassword, resetPassword, updateProfile } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.get("/verify", authMiddleware, verify);
router.put("/change-password", authMiddleware, changePassword);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.put("/update-profile", authMiddleware, updateProfile);

export default router;
