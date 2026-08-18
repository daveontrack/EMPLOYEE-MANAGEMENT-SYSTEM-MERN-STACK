import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { generatePayslip, getPayslips, getEmployeePayslips, updatePayslipStatus } from "../controllers/payslipController.js";

const router = express.Router();

router.post("/generate", authMiddleware, adminOnly, generatePayslip);
router.get("/", authMiddleware, adminOnly, getPayslips);
router.get("/employee/:id", authMiddleware, getEmployeePayslips);
router.put("/:id/status", authMiddleware, adminOnly, updatePayslipStatus);

export default router;
