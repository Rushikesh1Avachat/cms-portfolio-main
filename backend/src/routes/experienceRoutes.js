import express from 'express';
import {
  getAllExperience,
  getExperienceById,
  createExperience,
  updateExperience,
  deleteExperience
} from '../controllers/experienceController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllExperience);
router.get('/:id', getExperienceById);
router.post('/', verifyToken, isAdmin, createExperience);
router.put('/:id', verifyToken, isAdmin, updateExperience);
router.delete('/:id', verifyToken, isAdmin, deleteExperience);

export default router;
