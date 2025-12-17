import express from 'express';
import {
  getAllTestimonials,
  getFeaturedTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} from '../controllers/testimonialsController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllTestimonials);
router.get('/featured', getFeaturedTestimonials);
router.get('/:id', getTestimonialById);
router.post('/', verifyToken, isAdmin, createTestimonial);
router.put('/:id', verifyToken, isAdmin, updateTestimonial);
router.delete('/:id', verifyToken, isAdmin, deleteTestimonial);

export default router;
