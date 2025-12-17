import express from 'express';
import {
    getAllMedia,
    getMediaById,
    uploadMedia,
    deleteMedia,
    getMediaByType
} from '../controllers/mediaController.js';
import { upload } from '../utils/fileUpload.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllMedia);
router.get('/type/:type', getMediaByType);
router.get('/:id', getMediaById);
router.post('/upload', verifyToken, isAdmin, upload.single('file'), uploadMedia);
router.delete('/:id', verifyToken, isAdmin, deleteMedia);

export default router;

