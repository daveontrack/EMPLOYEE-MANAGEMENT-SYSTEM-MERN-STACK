import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import {
  addEmployee,
  upload,
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
  getSummary,
  getEmployeeSummary,
} from "../controllers/employeeController.js";

const router = express.Router();

router.get("/summary", authMiddleware, adminOnly, getSummary);
router.get("/dashboard-summary", authMiddleware, getEmployeeSummary);
router.get("/", authMiddleware, getEmployees);
router.post("/add", authMiddleware, adminOnly, upload.single("image"), addEmployee);
router.get("/:id", authMiddleware, getEmployee);
router.put("/:id", authMiddleware, adminOnly, updateEmployee);
router.delete("/:id", authMiddleware, adminOnly, deleteEmployee);

export default router;
