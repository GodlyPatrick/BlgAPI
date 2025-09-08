import User from "../models/userModel.js";
import fs from "fs";

export const getMyProfile = async (req, res) => {
  res.json({ user: req.user });
};

export const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const user = await User.findById(req.user._id);
    user.profilePic = req.file.path;
    await user.save();
    res.json({ message: "Profile pic uploaded", profilePic: user.profilePic });
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message });
  }
};

export const deleteProfilePic = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user.profilePic) return res.status(400).json({ message: "No profile pic to delete" });
    if (fs.existsSync(user.profilePic)) fs.unlinkSync(user.profilePic);
    user.profilePic = null;
    await user.save();
    res.json({ message: "Profile pic deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
};
