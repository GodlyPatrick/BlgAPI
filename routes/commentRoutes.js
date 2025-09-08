import express from "express";
import authenticate from "../middleware/authMiddleware.js";
import { addComment, getComments } from "../controllers/commentController.js";

const router = express.Router();
router.post("/:postId", authenticate, addComment);
router.get("/:postId", getComments);

export default router;

