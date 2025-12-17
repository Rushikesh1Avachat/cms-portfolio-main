import express from 'express';
import {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService
} from '../controllers/servicesController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllServices);
router.get('/:id', getServiceById);
router.post('/', verifyToken, isAdmin, createService);
router.put('/:id', verifyToken, isAdmin, updateService);
router.delete('/:id', verifyToken, isAdmin, deleteService);

export default router;
