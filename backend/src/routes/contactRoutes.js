import express from 'express';
import {
  getAllMessages,
  getMessageById,
  createMessage,
  replyToMessage,
  deleteMessage,
  getUnreadMessages
} from '../controllers/contactController.js';
import { verifyToken, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', verifyToken, isAdmin, getAllMessages);
router.get('/unread', verifyToken, isAdmin, getUnreadMessages);
router.post('/', createMessage);
router.get('/:id', verifyToken, isAdmin, getMessageById);
router.post('/:id/reply', replyToMessage);
router.delete('/:id', verifyToken, isAdmin, deleteMessage);

export default router;
