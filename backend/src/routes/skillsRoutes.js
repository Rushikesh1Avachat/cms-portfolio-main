import express from 'express';
import {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
  getSkillsByCategory
} from '../controllers/skillsController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllSkills);
router.get('/category/:category', getSkillsByCategory);
router.get('/:id', getSkillById);
router.post('/', verifyToken, isAdmin, createSkill);
router.put('/:id', verifyToken, isAdmin, updateSkill);
router.delete('/:id', verifyToken, isAdmin, deleteSkill);

export default router;

