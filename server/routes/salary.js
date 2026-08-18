import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { addSalary, getSalaries, getEmployeeSalary, getEmployeeSalaryHistory, updateSalary, deleteSalary } from "../controllers/salaryController.js";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, addSalary);
router.get("/", authMiddleware, adminOnly, getSalaries);
router.get("/employee/:id", authMiddleware, getEmployeeSalary);
router.get("/employee/:id/history", authMiddleware, getEmployeeSalaryHistory);
router.put("/:id", authMiddleware, adminOnly, updateSalary);
router.delete("/:id", authMiddleware, adminOnly, deleteSalary);

export default router;
