import LeaveBalance from "../models/LeaveBalance.js";

export const getLeaveBalance = async (req, res) => {
  try {
    const { id } = req.params;
    const year = new Date().getFullYear();
    let balance = await LeaveBalance.findOne({ employeeId: id, year });
    if (!balance) {
      balance = await LeaveBalance.create({ employeeId: id, year });
    }
    return res.status(200).json({ success: true, balance });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const updateLeaveBalance = async (req, res) => {
  try {
    const { id } = req.params;
    const { sick, casual, paid, unpaid } = req.body;
    const year = new Date().getFullYear();
    const balance = await LeaveBalance.findOneAndUpdate(
      { employeeId: id, year },
      { $set: { sick, casual, paid, unpaid } },
      { new: true }
    );
    if (!balance) {
      return res.status(404).json({ success: false, error: "Leave balance not found" });
    }
    return res.status(200).json({ success: true, balance });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deductLeave = async (employeeId, leaveType, days = 1) => {
  try {
    const year = new Date().getFullYear();
    const balance = await LeaveBalance.findOne({ employeeId, year });
    if (!balance) {
      await LeaveBalance.create({ employeeId, year });
      return true;
    }
    const type = leaveType.toLowerCase();
    if (!balance[type] || balance[type] < days) return false;
    balance[type] -= days;
    await balance.save();
    return true;
  } catch {
    return false;
  }
};
