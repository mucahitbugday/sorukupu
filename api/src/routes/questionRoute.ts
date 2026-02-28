import { Router } from 'express';
import { createQuestion, getQuestionById, getQuestions } from '../controllers/questionController';
import { createComment, getCommentsByQuestionId } from '../controllers/commentController';
import { toggleLike } from '../controllers/likeController';

const router = Router();

router.get('/', getQuestions);
router.post('/', createQuestion);
router.get('/:id', getQuestionById);

router.get('/:questionId/comments', getCommentsByQuestionId);
router.post('/:questionId/comments', createComment);

router.post('/:questionId/likes/toggle', toggleLike);

export default router;
