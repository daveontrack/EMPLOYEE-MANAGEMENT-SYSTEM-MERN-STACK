import mongoose from "mongoose";

const leaveBalanceSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true, unique: true },
  sick: { type: Number, default: 12 },
  casual: { type: Number, default: 12 },
  paid: { type: Number, default: 10 },
  unpaid: { type: Number, default: 0 },
  year: { type: Number, required: true, default: new Date().getFullYear() },
}, { timestamps: true });

const LeaveBalance = mongoose.model("LeaveBalance", leaveBalanceSchema);
export default LeaveBalance;
