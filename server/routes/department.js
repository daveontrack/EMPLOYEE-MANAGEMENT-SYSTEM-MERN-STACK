import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { addDepartment, getDepartments, getDepartment, updateDepartment, deleteDepartment, getDepartmentStats } from "../controllers/departmentController.js";

const router = express.Router();

router.get("/", authMiddleware, getDepartments);
router.get("/stats", authMiddleware, adminOnly, getDepartmentStats);
router.get("/:id", authMiddleware, getDepartment);
router.post("/", authMiddleware, adminOnly, addDepartment);
router.put("/:id", authMiddleware, adminOnly, updateDepartment);
router.delete("/:id", authMiddleware, adminOnly, deleteDepartment);

export default router;
