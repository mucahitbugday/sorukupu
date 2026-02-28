import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUserQuestions,
  getUserComments,
  getUserLibrary,
  getUserGroups
} from '../controllers/userController';

const router = Router();

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

router.get('/:id/questions', getUserQuestions);
router.get('/:id/comments', getUserComments);
router.get('/:id/library', getUserLibrary);
router.get('/:id/groups', getUserGroups);

export default router;
