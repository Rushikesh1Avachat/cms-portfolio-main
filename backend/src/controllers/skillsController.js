import supabase from '../config/supabaseClient.js';
import Skill from '../models/Skill.js';

export const getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.getAll(supabase);
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSkillById = async (req, res) => {
  try {
    const skill = await Skill.getById(supabase, req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    res.json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createSkill = async (req, res) => {
  try {
    const skillData = req.body.skill || req.body;
    const skill = await Skill.create(supabase, skillData);
    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateSkill = async (req, res) => {
  try {
    const skill = await Skill.update(supabase, req.params.id, req.body);
    res.json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteSkill = async (req, res) => {
  try {
    await Skill.delete(supabase, req.params.id);
    res.json({ message: 'Skill deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSkillsByCategory = async (req, res) => {
  try {
    const skills = await Skill.getByCategory(supabase, req.params.category);
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

