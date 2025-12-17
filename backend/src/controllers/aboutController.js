import supabase from '../config/supabaseClient.js';
import { aboutQueries as About } from '../models/About.js';

export const getAbout = async (req, res) => {
  try {
    const aboutList = await About.getAll(supabase);
    const about = (aboutList && aboutList.length) ? aboutList[0] : null;
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createAbout = async (req, res) => {
  try {
    const aboutList = await About.getAll(supabase);
    if (aboutList && aboutList.length) {
      const existing = aboutList[0];
      const updated = await About.update(supabase, existing.id, req.body);
      res.json(updated);
    } else {
      const about = await About.create(supabase, req.body);
      res.status(201).json(about);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAbout = async (req, res) => {
  try {
    const about = await About.update(supabase, req.params.id, req.body);
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteAbout = async (req, res) => {
  try {
    await About.delete(supabase, req.params.id);
    res.json({ message: 'About deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
