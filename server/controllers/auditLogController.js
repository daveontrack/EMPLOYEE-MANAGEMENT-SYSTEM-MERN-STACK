import AuditLog from "../models/AuditLog.js";

export const getAuditLogs = async (req, res) => {
  try {
    const { page = 1, limit = 50, entity, action, userId } = req.query;
    const filter = {};
    if (entity) filter.entity = entity;
    if (action) filter.action = action;
    if (userId) filter.userId = userId;
    const logs = await AuditLog.find(filter)
      .populate("userId", "name role")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    const total = await AuditLog.countDocuments(filter);
    return res.status(200).json({ success: true, logs, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const createAuditLog = async ({ userId, action, entity, entityId, details, ip }) => {
  try {
    const log = new AuditLog({ userId, action, entity, entityId, details, ip });
    await log.save();
  } catch (error) {
    // silent fail - don't break main flow
  }
};
