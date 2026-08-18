import Salary from "../models/Salary.js";
import Employee from "../models/Employee.js";

export const addSalary = async (req, res) => {
  try {
    const { employeeId, baseSalary, allowances, deductions, effectiveDate } = req.body;
    const salary = new Salary({ employeeId, baseSalary, allowances, deductions, effectiveDate });
    await salary.save();
    return res.status(201).json({ success: true, salary });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find()
      .populate({ path: "employeeId", populate: { path: "userId", select: "name" } })
      .sort({ effectiveDate: -1 });
    return res.status(200).json({ success: true, salaries });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getEmployeeSalary = async (req, res) => {
  try {
    const { id } = req.params;
    const salary = await Salary.find({ employeeId: id, status: "active" })
      .sort({ effectiveDate: -1 })
      .limit(1);
    if (!salary.length) {
      return res.status(404).json({ success: false, error: "No salary record found" });
    }
    return res.status(200).json({ success: true, salary: salary[0] });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getEmployeeSalaryHistory = async (req, res) => {
  try {
    const { id } = req.params;
    const salaries = await Salary.find({ employeeId: id }).sort({ effectiveDate: -1 });
    return res.status(200).json({ success: true, salaries });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const updateSalary = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Salary.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, error: "Salary record not found" });
    }
    existing.status = "inactive";
    await existing.save();
    const updated = await Salary.findOneAndUpdate(
      { _id: id },
      { $set: { ...req.body, status: "active" } },
      { new: true }
    );
    return res.status(200).json({ success: true, salary: updated });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteSalary = async (req, res) => {
  try {
    const salary = await Salary.findByIdAndDelete(req.params.id);
    if (!salary) {
      return res.status(404).json({ success: false, error: "Salary record not found" });
    }
    return res.status(200).json({ success: true, message: "Salary deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
