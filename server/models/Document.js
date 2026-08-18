import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  documentType: { type: String, enum: ["id", "contract", "certificate", "other"], default: "other" },
  description: { type: String },
}, { timestamps: true });

const Document = mongoose.model("Document", documentSchema);
export default Document;
