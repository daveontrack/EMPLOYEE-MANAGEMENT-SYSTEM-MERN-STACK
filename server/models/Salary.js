import mongoose from "mongoose";

const salarySchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  baseSalary: { type: Number, required: true },
  allowances: { type: Number, default: 0 },
  deductions: { type: Number, default: 0 },
  netSalary: { type: Number },
  effectiveDate: { type: Date, required: true },
  status: { type: String, enum: ["active", "inactive"], default: "active" },
}, { timestamps: true });

salarySchema.pre("save", function (next) {
  this.netSalary = this.baseSalary + this.allowances - this.deductions;
  next();
});

const Salary = mongoose.model("Salary", salarySchema);
export default Salary;
