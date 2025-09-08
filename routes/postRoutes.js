import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { createPost, getPosts, getPostById, updatePost, deletePost } from "../controllers/postController.js";

const router = express.Router();
router.post("/", authenticate, upload.single("image"), createPost);
router.get("/", getPosts);
router.get("/:id", getPostById);
router.put("/:id", authenticate, upload.single("image"), updatePost);
router.delete("/:id", authenticate, deletePost);

export default router;

