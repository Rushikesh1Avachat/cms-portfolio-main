import supabase from '../config/supabaseClient.js';
import Blog from '../models/Blog.js';

export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.getPublished(supabase);
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.getById(supabase, req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    const updated = await Blog.incrementViews(supabase, req.params.id);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.getBySlug(supabase, req.params.slug);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    const updated = await Blog.incrementViews(supabase, blog.id);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createBlog = async (req, res) => {
  try {
    const slug = req.body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const blog = await Blog.create(supabase, {
      ...req.body,
      slug,
      published_at: req.body.published ? new Date().toISOString() : null
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.update(supabase, req.params.id, req.body);
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    await Blog.delete(supabase, req.params.id);
    res.json({ message: 'Blog deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const searchBlogs = async (req, res) => {
  try {
    const { query } = req.query;
    const blogs = await Blog.search(supabase, query);
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
