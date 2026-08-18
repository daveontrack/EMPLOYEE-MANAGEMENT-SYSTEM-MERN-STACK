import Document from "../models/Document.js";
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/documents/"),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

export const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|pdf|doc|docx/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    cb(null, ext && mime);
  },
  limits: { fileSize: 10 * 1024 * 1024 },
});

export const uploadDocument = async (req, res) => {
  try {
    const { employeeId, documentType, description } = req.body;
    const fileUrl = `/public/documents/${req.file.filename}`;
    const doc = new Document({
      employeeId,
      fileName: req.file.originalname,
      fileUrl,
      documentType,
      description,
    });
    await doc.save();
    return res.status(201).json({ success: true, document: doc });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getDocuments = async (req, res) => {
  try {
    const { employeeId } = req.query;
    const filter = employeeId ? { employeeId } : {};
    const docs = await Document.find(filter).populate("employeeId").sort({ createdAt: -1 });
    return res.status(200).json({ success: true, documents: docs });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findByIdAndDelete(req.params.id);
    if (!doc) {
      return res.status(404).json({ success: false, error: "Document not found" });
    }
    return res.status(200).json({ success: true, message: "Document deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
