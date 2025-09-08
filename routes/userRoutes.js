import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { getMyProfile, uploadProfilePic, deleteProfilePic } from "../controllers/userController.js";

const router = express.Router();
router.get("/me", authenticate, getMyProfile);
router.post("/me/profile-pic", authenticate, upload.single("profile"), uploadProfilePic);
router.delete("/me/profile-pic", authenticate, deleteProfilePic);

export default router;
