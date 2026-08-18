import express from "express";
import authMiddleware, { adminOnly } from "../middleware/authMiddleware.js";
import { upload, uploadDocument, getDocuments, deleteDocument } from "../controllers/documentController.js";

const router = express.Router();

router.post("/upload", authMiddleware, upload.single("file"), uploadDocument);
router.get("/", authMiddleware, getDocuments);
router.delete("/:id", authMiddleware, adminOnly, deleteDocument);

export default router;
