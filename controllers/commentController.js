import Comment from "../models/commentModel.js";
import Post from "../models/postModel.js";

export const addComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { text } = req.body;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found 🚫" });

    const comment = new Comment({ text, author: req.user._id, post: postId });
    await comment.save();

    res.status(201).json({ message: "Comment added ✅", comment });
  } catch (error) {
    res.status(500).json({ message: "Failed to add comment 🛠️", error: error.message });
  }
};

export const getComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await Comment.find({ post: postId }).populate("author", "username email");
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch comments 🛠️", error: error.message });
  }
};
