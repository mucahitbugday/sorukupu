import { Router } from 'express';
import {
    getAllLikes,
    getLikeById,
    createLike,
    updateLike,
    deleteLike,
} from '../controllers/likeController';

const router = Router();

router.get('/', getAllLikes);
router.get('/:id', getLikeById);
router.post('/', createLike);
router.put('/:id', updateLike);
router.delete('/:id', deleteLike);

export default router;
