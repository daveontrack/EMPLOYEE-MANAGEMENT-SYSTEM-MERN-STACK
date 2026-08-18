import Leave from "../models/Leave.js";
import Employee from "../models/Employee.js";
import Notification from "../models/Notification.js";

const applyLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;
    const employee = await Employee.findOne({ userId: req.user._id });
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }

    const newLeave = new Leave({
      employeeId: employee._id,
      leaveType,
      startDate,
      endDate,
      reason,
    });
    await newLeave.save();

    const admins = await (await import("../models/User.js")).default.find({ role: "admin" });
    for (const admin of admins) {
      await Notification.create({
        userId: admin._id,
        message: `New ${leaveType} leave request from ${req.user.name}`,
        type: "leave",
        link: "/admin-dashboard/leaves",
      });
    }

    return res.status(200).json({ success: true, message: "Leave applied" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Apply leave server error" });
  }
};

const getLeaves = async (req, res) => {
  try {
    let leaves;
    if (req.user.role === "admin") {
      leaves = await Leave.find()
        .populate({
          path: "employeeId",
          populate: [
            { path: "userId", select: "name email" },
            { path: "department", select: "dep_name" },
          ],
        });
    } else {
      const employee = await Employee.findOne({ userId: req.user._id });
      if (!employee) {
        return res.status(404).json({ success: false, error: "Employee not found" });
      }
      leaves = await Leave.find({ employeeId: employee._id });
    }
    return res.status(200).json({ success: true, leaves });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get leaves server error" });
  }
};

const getEmployeeLeaves = async (req, res) => {
  try {
    const employee = await Employee.findOne({ userId: req.user._id });
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }
    const leaves = await Leave.find({ employeeId: employee._id });
    return res.status(200).json({ success: true, leaves });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get employee leaves server error" });
  }
};

const updateLeaveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ success: false, error: "Invalid status" });
    }
    const leave = await Leave.findByIdAndUpdate(id, { status }, { new: true });
    if (!leave) {
      return res.status(404).json({ success: false, error: "Leave not found" });
    }

    if (status === "approved") {
      const { deductLeave } = await import("./leaveBalanceController.js");
      await deductLeave(leave.employeeId, leave.leaveType);
    }

    const employee = await Employee.findById(leave.employeeId);
    if (employee) {
      await Notification.create({
        userId: employee.userId,
        message: `Your ${leave.leaveType} leave request has been ${status}`,
        type: "leave",
        link: "/employee-dashboard/leaves",
      });
    }

    return res.status(200).json({ success: true, message: `Leave ${status}` });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Update leave status server error" });
  }
};

export { applyLeave, getLeaves, getEmployeeLeaves, updateLeaveStatus };
