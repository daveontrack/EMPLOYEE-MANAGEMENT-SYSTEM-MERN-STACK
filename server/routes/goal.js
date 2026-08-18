import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { addGoal, getEmployeeGoals, getAllGoals, updateGoal, deleteGoal } from "../controllers/goalController.js";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, addGoal);
router.get("/", authMiddleware, adminOnly, getAllGoals);
router.get("/employee/:id", authMiddleware, getEmployeeGoals);
router.put("/:id", authMiddleware, adminOnly, updateGoal);
router.delete("/:id", authMiddleware, adminOnly, deleteGoal);

export default router;
