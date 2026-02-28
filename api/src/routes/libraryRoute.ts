import { Router } from 'express';
import { addToLibrary, getUserLibrary, removeFromLibrary } from '../controllers/libraryController';

const router = Router();

router.get('/:userId', getUserLibrary);
router.post('/:userId/:questionId', addToLibrary);
router.delete('/:userId/:questionId', removeFromLibrary);

export default router;
