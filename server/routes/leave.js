import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { applyLeave, getLeaves, getEmployeeLeaves, updateLeaveStatus } from "../controllers/leaveController.js";

const router = express.Router();

router.post("/apply", authMiddleware, applyLeave);
router.get("/", authMiddleware, getLeaves);
router.get("/employee", authMiddleware, getEmployeeLeaves);
router.put("/:id/status", authMiddleware, adminOnly, updateLeaveStatus);

export default router;
