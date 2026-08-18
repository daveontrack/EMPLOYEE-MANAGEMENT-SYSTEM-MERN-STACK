import mongoose from "mongoose";

const goalSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  title: { type: String, required: true },
  description: { type: String },
  targetDate: { type: Date },
  status: { type: String, enum: ["not-started", "in-progress", "completed"], default: "not-started" },
  rating: { type: Number, min: 1, max: 5 },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  reviewComments: { type: String },
}, { timestamps: true });

const Goal = mongoose.model("Goal", goalSchema);
export default Goal;
