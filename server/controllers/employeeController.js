import multer from "multer";
import Employee from "../models/Employee.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import path from "path";
import Department from "../models/Department.js";

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

const addEmployee = async (req, res) => {
  try {
    const { name, email, employeeId, dob, gender, maritalStatus, designation, department, salary, password, role } = req.body;

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success: false, error: "User already registered" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name, email, password: hashPassword,
      role: role || "employee",
      profileImage: req.file ? req.file.filename : "",
    });
    const savedUser = await newUser.save();

    const newEmployee = new Employee({
      userId: savedUser._id, employeeId, dob, gender, maritalStatus,
      designation, department, salary,
    });
    await newEmployee.save();

    return res.status(200).json({ success: true, message: "Employee created" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server error in adding employee" });
  }
};

const getEmployees = async (req, res) => {
  try {
    const { search, department, status } = req.query;
    let query = {};
    if (search) {
      const regex = new RegExp(search, "i");
      const users = await User.find({ name: { $regex: regex } }).select("_id");
      const userIds = users.map((u) => u._id);
      query.$or = [
        { userId: { $in: userIds } },
        { employeeId: { $regex: regex } },
        { designation: { $regex: regex } },
      ];
    }
    if (department) query.department = department;
    if (status) query.status = status;
    const employees = await Employee.find(query)
      .populate("userId", "-password")
      .populate("department");
    return res.status(200).json({ success: true, employees });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get employees server error" });
  }
};

const getEmployee = async (req, res) => {
  const { id } = req.params;
  try {
    const employee = await Employee.findById(id)
      .populate("userId", "-password")
      .populate("department");
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    return res.status(200).json({ success: true, employee });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get employee server error" });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, maritalStatus, designation, department, salary } = req.body;
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    await User.findByIdAndUpdate(employee.userId, { name }, { new: true });
    const updatedEmployee = await Employee.findByIdAndUpdate(
      id, { maritalStatus, designation, department, salary }, { new: true }
    );
    if (!updatedEmployee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    return res.status(200).json({ success: true, message: "Employee updated" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Update employee server error" });
  }
};

const deactivateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findByIdAndUpdate(id, { status: "inactive" }, { new: true });
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    return res.status(200).json({ success: true, message: "Employee deactivated" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Deactivate employee server error" });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    await User.findByIdAndDelete(employee.userId);
    await Employee.findByIdAndDelete(id);
    return res.status(200).json({ success: true, message: "Employee deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Delete employee server error" });
  }
};

const getSummary = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    const activeEmployees = await Employee.countDocuments({ status: "active" });
    const totalDepartments = await Department.countDocuments();
    const salaryData = await Employee.aggregate([
      { $group: { _id: null, totalSalary: { $sum: "$salary" } } },
    ]);
    const totalSalary = salaryData.length > 0 ? salaryData[0].totalSalary : 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayEnd = new Date(today.getTime() + 86400000);
    const Attendance = (await import("../models/Attendance.js")).default;
    const presentToday = await Attendance.countDocuments({
      date: { $gte: today, $lt: todayEnd },
      status: "present",
    });
    const absentToday = totalEmployees - presentToday;

    const leavePending = (await import("../models/Leave.js")).default;
    const pendingLeaves = await leavePending.countDocuments({ status: "pending" });

    return res.status(200).json({
      success: true,
      totalEmployees,
      activeEmployees,
      totalDepartments,
      totalSalary,
      presentToday,
      absentToday,
      pendingLeaves,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Summary server error" });
  }
};

const getEmployeeSummary = async (req, res) => {
  try {
    const userId = req.user._id;
    const employee = await Employee.findOne({ userId })
      .populate("userId", "-password")
      .populate("department");
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    return res.status(200).json({ success: true, employee });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Employee summary server error" });
  }
};

export { addEmployee, upload, getEmployees, getEmployee, updateEmployee, deactivateEmployee, deleteEmployee, getSummary, getEmployeeSummary };
