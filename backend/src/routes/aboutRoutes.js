import express from 'express';
import { getAbout, createAbout, updateAbout, deleteAbout } from '../controllers/aboutController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAbout);
router.post('/', verifyToken, isAdmin, createAbout);
router.put('/:id', verifyToken, isAdmin, updateAbout);
router.delete('/:id', verifyToken, isAdmin, deleteAbout);

export default router;
