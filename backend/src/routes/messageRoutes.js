import express from 'express';
import {
  sendMessage,
  editMessage,
  deleteMessage,
  markMessageAsRead,
  addReaction,
} from '../controllers/messageController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/send', sendMessage);
router.put('/:messageId', editMessage);
router.delete('/:messageId', deleteMessage);
router.put('/:messageId/read', markMessageAsRead);
router.put('/:messageId/reaction', addReaction);

export default router;
