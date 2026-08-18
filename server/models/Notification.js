import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ["leave", "attendance", "salary", "announcement", "general"], default: "general" },
  isRead: { type: Boolean, default: false },
  link: { type: String },
}, { timestamps: true });

const Notification = mongoose.model("Notification", notificationSchema);
export default Notification;
