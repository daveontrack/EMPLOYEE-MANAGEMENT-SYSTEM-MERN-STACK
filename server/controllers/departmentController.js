import Department from "../models/Department.js";
import Employee from "../models/Employee.js";

const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find();
    return res.status(200).json({ success: true, departments });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get departments server error" });
  }
};

const addDepartment = async (req, res) => {
  try {
    const { dep_name, description } = req.body;
    const newDep = new Department({ dep_name, description });
    await newDep.save();
    return res.status(200).json({ success: true, department: newDep });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Add department server error" });
  }
};

const getDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const department = await Department.findById(id);
    if (!department) {
      return res.status(404).json({ success: false, error: "Department not found" });
    }
    return res.status(200).json({ success: true, department });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get department server error" });
  }
};

const updateDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const { dep_name, description } = req.body;
    const updatedDep = await Department.findByIdAndUpdate(id, { dep_name, description }, { new: true });
    if (!updatedDep) {
      return res.status(404).json({ success: false, error: "Department not found" });
    }
    return res.status(200).json({ success: true, department: updatedDep });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Update department server error" });
  }
};

const deleteDepartment = async (req, res) => {
  try {
    const { id } = req.params;
    const employeeCount = await Employee.countDocuments({ department: id });
    if (employeeCount > 0) {
      return res.status(400).json({ success: false, error: `Cannot delete: ${employeeCount} employee(s) assigned to this department` });
    }
    const deleted = await Department.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: "Department not found" });
    }
    return res.status(200).json({ success: true, message: "Department deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Delete department server error" });
  }
};

const getDepartmentStats = async (req, res) => {
  try {
    const departments = await Department.find();
    const stats = await Promise.all(
      departments.map(async (dep) => {
        const employeeCount = await Employee.countDocuments({ department: dep._id, status: "active" });
        return { _id: dep._id, name: dep.dep_name, employeeCount };
      })
    );
    return res.status(200).json({ success: true, stats });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Department stats error" });
  }
};

export { addDepartment, getDepartments, getDepartment, updateDepartment, deleteDepartment, getDepartmentStats };
