import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

const WORK_START_HOUR = 9;
const STANDARD_HOURS = 8;

const calculateWorkingHours = (checkIn, checkOut) => {
  if (!checkOut) return 0;
  const diffMs = checkOut - checkIn;
  return Math.round((diffMs / (1000 * 60 * 60)) * 100) / 100;
};

const checkIn = async (req, res) => {
  try {
    const employee = await Employee.findOne({ userId: req.user._id });
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await Attendance.findOne({
      employeeId: employee._id,
      date: { $gte: today, $lt: new Date(today.getTime() + 86400000) },
    });

    if (existing) {
      return res.status(400).json({ success: false, error: "Already checked in today" });
    }

    const now = new Date();
    const hour = now.getHours();
    const status = hour >= WORK_START_HOUR ? "present" : "present";

    const attendance = new Attendance({
      employeeId: employee._id,
      date: now,
      checkIn: now,
      status,
    });
    await attendance.save();
    return res.status(200).json({ success: true, message: "Checked in successfully", attendance });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Check in server error" });
  }
};

const checkOut = async (req, res) => {
  try {
    const employee = await Employee.findOne({ userId: req.user._id });
    if (!employee) {
      return res.status(404).json({ success: false, error: "Employee not found" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOne({
      employeeId: employee._id,
      date: { $gte: today, $lt: new Date(today.getTime() + 86400000) },
    });

    if (!attendance) {
      return res.status(400).json({ success: false, error: "No check-in found for today" });
    }
    if (attendance.checkOut) {
      return res.status(400).json({ success: false, error: "Already checked out today" });
    }

    attendance.checkOut = new Date();
    attendance.workingHours = calculateWorkingHours(attendance.checkIn, attendance.checkOut);
    await attendance.save();
    return res.status(200).json({ success: true, message: "Checked out successfully", workingHours: attendance.workingHours });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Check out server error" });
  }
};

const getAttendance = async (req, res) => {
  try {
    const { date, month, year } = req.query;
    let query = {};

    if (req.user.role !== "admin") {
      const employee = await Employee.findOne({ userId: req.user._id });
      if (!employee) {
        return res.status(404).json({ success: false, error: "Employee not found" });
      }
      query.employeeId = employee._id;
    }

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(startDate.getTime() + 86400000);
      query.date = { $gte: startDate, $lt: endDate };
    } else if (month && year) {
      const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
      const endDate = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const attendance = await Attendance.find(query)
      .populate({
        path: "employeeId",
        populate: { path: "userId", select: "name" },
      })
      .sort({ date: -1 });

    return res.status(200).json({ success: true, attendance });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Get attendance server error" });
  }
};

export { checkIn, checkOut, getAttendance };
