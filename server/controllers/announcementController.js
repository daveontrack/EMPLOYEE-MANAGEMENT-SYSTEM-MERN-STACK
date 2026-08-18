import Announcement from "../models/Announcement.js";

export const addAnnouncement = async (req, res) => {
  try {
    const { title, message, targetAudience } = req.body;
    const announcement = new Announcement({
      title,
      message,
      targetAudience,
      createdBy: req.user._id,
    });
    await announcement.save();
    return res.status(201).json({ success: true, announcement });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const getAnnouncements = async (req, res) => {
  try {
    const { role } = req.user;
    const filter = { isActive: true };
    if (role !== "admin") {
      filter.$or = [{ targetAudience: "all" }, { targetAudience: role }];
    }
    const announcements = await Announcement.find(filter)
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, announcements });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!announcement) {
      return res.status(404).json({ success: false, error: "Announcement not found" });
    }
    return res.status(200).json({ success: true, announcement });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      { $set: { isActive: false } },
      { new: true }
    );
    if (!announcement) {
      return res.status(404).json({ success: false, error: "Announcement not found" });
    }
    return res.status(200).json({ success: true, message: "Announcement deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
