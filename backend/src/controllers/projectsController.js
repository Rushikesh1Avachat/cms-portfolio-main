import supabase from '../config/supabaseClient.js';
import Project from '../models/Project.js';

export const getAllProjects = async (req, res) => {
    try {
        const projects = await Project.getAll(supabase);
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getFeaturedProjects = async (req, res) => {
    try {
        const projects = await Project.getFeatured(supabase);
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getProjectById = async (req, res) => {
    try {
        const project = await Project.getById(supabase, req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });
        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createProject = async (req, res) => {
    try {
        const project = await Project.create(supabase, req.body);
        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateProject = async (req, res) => {
    try {
        const project = await Project.update(supabase, req.params.id, req.body);
        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteProject = async (req, res) => {
    try {
        await Project.delete(supabase, req.params.id);
        res.json({ message: 'Project deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getProjectsByCategory = async (req, res) => {
    try {
        const projects = await Project.getByCategory(supabase, req.params.category);
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};