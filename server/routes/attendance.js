import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { checkIn, checkOut, getAttendance } from "../controllers/attendanceController.js";

const router = express.Router();

router.post("/check-in", authMiddleware, checkIn);
router.post("/check-out", authMiddleware, checkOut);
router.get("/", authMiddleware, getAttendance);

export default router;
