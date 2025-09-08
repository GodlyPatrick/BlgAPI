import Post from "../models/postModel.js";
import fs from "fs";

export const createPost = async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title || !content) return res.status(400).json({ message: "Title and content required" });

    const tagsArr = tags ? (typeof tags === "string" ? tags.split(",").map(t=>t.trim().toLowerCase()) : tags) : [];
    const post = await Post.create({
      title, content, tags: tagsArr, author: req.user._id, image: req.file ? req.file.path : null
    });
    res.status(201).json({ message: "Post created", post });
  } catch (error) {
    res.status(500).json({ message: "Create failed", error: error.message });
  }
};

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "username email");
    res.json({ posts });
  } catch (error) {
    res.status(500).json({ message: "Fetch failed", error: error.message });
  }
};

export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("author", "username email");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json({ post });
  } catch (error) {
    res.status(500).json({ message: "Fetch failed", error: error.message });
  }
};

export const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.user._id.toString() && req.user.role !== "superAdmin")
      return res.status(403).json({ message: "Not authorized" });

    post.title = req.body.title ?? post.title;
    post.content = req.body.content ?? post.content;
    if (req.body.tags) post.tags = typeof req.body.tags === "string" ? req.body.tags.split(",").map(t=>t.trim().toLowerCase()) : req.body.tags;

    if (req.file) {
      if (post.image && fs.existsSync(post.image)) fs.unlinkSync(post.image);
      post.image = req.file.path;
    }
    await post.save();
    res.json({ message: "Updated", post });
  } catch (error) {
    res.status(500).json({ message: "Update failed", error: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    if (post.author.toString() !== req.user._id.toString() && req.user.role !== "superAdmin")
      return res.status(403).json({ message: "Not authorized" });

    if (post.image && fs.existsSync(post.image)) fs.unlinkSync(post.image);
    await post.deleteOne();
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed", error: error.message });
  }
};
