import Goal from "../models/Goal.js";
import Employee from "../models/Employee.js";

export const addGoal = async (req, res) => {
  try {
    const goal = new Goal({
      ...req.body,
      reviewedBy: req.user._id,
    });
    await goal.save();
    return res.status(201).json({ success: true, goal });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getEmployeeGoals = async (req, res) => {
  try {
    const { id } = req.params;
    const goals = await Goal.find({ employeeId: id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, goals });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getAllGoals = async (req, res) => {
  try {
    const goals = await Goal.find()
      .populate({ path: "employeeId", populate: { path: "userId", select: "name" } })
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, goals });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findByIdAndUpdate(
      req.params.id,
      { $set: { ...req.body, reviewedBy: req.user._id } },
      { new: true }
    );
    if (!goal) {
      return res.status(404).json({ success: false, error: "Goal not found" });
    }
    return res.status(200).json({ success: true, goal });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findByIdAndDelete(req.params.id);
    if (!goal) {
      return res.status(404).json({ success: false, error: "Goal not found" });
    }
    return res.status(200).json({ success: true, message: "Goal deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
