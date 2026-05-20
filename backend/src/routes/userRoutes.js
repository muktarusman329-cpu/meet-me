import express from 'express';
import {
  getAllUsers,
  getUserById,
  searchUsers,
  updateUserProfile,
  updateUserStatus,
} from '../controllers/userController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getAllUsers);
router.get('/search', searchUsers);
router.get('/:id', getUserById);
router.put('/profile', updateUserProfile);
router.put('/status', updateUserStatus);

export default router;
