import Payslip from "../models/Payslip.js";
import Salary from "../models/Salary.js";
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

export const generatePayslip = async (req, res) => {
  try {
    const { employeeId, month, year } = req.body;
    const salary = await Salary.findOne({ employeeId, status: "active" }).sort({ effectiveDate: -1 });
    if (!salary) {
      return res.status(404).json({ success: false, error: "No active salary found for this employee" });
    }
    const existing = await Payslip.findOne({ employeeId, month, year });
    if (existing) {
      return res.status(400).json({ success: false, error: "Payslip already exists for this month" });
    }
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);
    const workingDays = endDate.getDate();
    const attendance = await Attendance.find({
      employeeId,
      date: { $gte: startDate, $lte: endDate },
      status: "present",
    });
    const daysPresent = attendance.length;
    const netSalary = Math.round((salary.baseSalary + salary.allowances - salary.deductions) * (daysPresent / workingDays));
    const payslip = new Payslip({
      employeeId,
      salaryId: salary._id,
      month,
      year,
      baseSalary: salary.baseSalary,
      allowances: salary.allowances,
      deductions: salary.deductions,
      netSalary,
      workingDays,
      daysPresent,
    });
    await payslip.save();
    return res.status(201).json({ success: true, payslip });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getPayslips = async (req, res) => {
  try {
    const payslips = await Payslip.find()
      .populate({ path: "employeeId", populate: { path: "userId", select: "name" } })
      .sort({ year: -1, month: -1 });
    return res.status(200).json({ success: true, payslips });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getEmployeePayslips = async (req, res) => {
  try {
    const { id } = req.params;
    const payslips = await Payslip.find({ employeeId: id }).sort({ year: -1, month: -1 });
    return res.status(200).json({ success: true, payslips });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const updatePayslipStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const payslip = await Payslip.findByIdAndUpdate(id, { status }, { new: true });
    if (!payslip) {
      return res.status(404).json({ success: false, error: "Payslip not found" });
    }
    return res.status(200).json({ success: true, payslip });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
