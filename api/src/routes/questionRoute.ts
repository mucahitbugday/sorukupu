import { Router } from 'express';
import {
	createQuestion,
	getQuestionById,
	getQuestions,
	updateQuestion,
	deleteQuestion,
	getQuestionComments,
	getQuestionLikes,
	getQuestionGroups,
	getQuestionHashtags,
} from '../controllers/questionController';
import { createComment } from '../controllers/commentController';
import { toggleLike } from '../controllers/likeController';
import { questionImageUpload } from '../middlewares/uploadMiddleware';

const router = Router();

router.get('/', getQuestions);
router.post('/', questionImageUpload.single('Image'), createQuestion);
router.get('/:id', getQuestionById);
router.put('/:id', updateQuestion);
router.delete('/:id', deleteQuestion);

router.get('/:id/comments', getQuestionComments);
router.get('/:id/likes', getQuestionLikes);
router.get('/:id/groups', getQuestionGroups);
router.get('/:id/hashtags', getQuestionHashtags);

router.post('/:questionId/comments', createComment);

router.post('/:questionId/likes/toggle', toggleLike);

export default router;
