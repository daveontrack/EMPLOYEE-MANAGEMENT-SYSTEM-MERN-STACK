import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { getAuditLogs } from "../controllers/auditLogController.js";

const router = express.Router();

router.get("/", authMiddleware, adminOnly, getAuditLogs);

export default router;
