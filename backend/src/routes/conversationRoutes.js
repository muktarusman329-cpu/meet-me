import express from 'express';
import {
  getConversations,
  createOrGetConversation,
  getConversationMessages,
  deleteConversation,
} from '../controllers/conversationController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getConversations);
router.post('/create', createOrGetConversation);
router.get('/:conversationId/messages', getConversationMessages);
router.delete('/:conversationId', deleteConversation);

export default router;
