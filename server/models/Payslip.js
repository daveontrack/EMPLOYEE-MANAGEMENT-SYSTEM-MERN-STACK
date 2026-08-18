import mongoose from "mongoose";

const payslipSchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  salaryId: { type: mongoose.Schema.Types.ObjectId, ref: "Salary", required: true },
  month: { type: Number, required: true, min: 1, max: 12 },
  year: { type: Number, required: true },
  baseSalary: { type: Number, required: true },
  allowances: { type: Number, default: 0 },
  deductions: { type: Number, default: 0 },
  netSalary: { type: Number, required: true },
  workingDays: { type: Number, default: 0 },
  daysPresent: { type: Number, default: 0 },
  status: { type: String, enum: ["generated", "paid"], default: "generated" },
}, { timestamps: true });

const Payslip = mongoose.model("Payslip", payslipSchema);
export default Payslip;
