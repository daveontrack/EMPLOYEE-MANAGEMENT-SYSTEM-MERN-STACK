import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { addAnnouncement, getAnnouncements, updateAnnouncement, deleteAnnouncement } from "../controllers/announcementController.js";

const router = express.Router();

router.post("/", authMiddleware, adminOnly, addAnnouncement);
router.get("/", authMiddleware, getAnnouncements);
router.put("/:id", authMiddleware, adminOnly, updateAnnouncement);
router.delete("/:id", authMiddleware, adminOnly, deleteAnnouncement);

export default router;
