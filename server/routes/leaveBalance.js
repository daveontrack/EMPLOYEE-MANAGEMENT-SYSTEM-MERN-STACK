import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { getLeaveBalance, updateLeaveBalance } from "../controllers/leaveBalanceController.js";

const router = express.Router();

router.get("/:id", authMiddleware, getLeaveBalance);
router.put("/:id", authMiddleware, adminOnly, updateLeaveBalance);

export default router;
