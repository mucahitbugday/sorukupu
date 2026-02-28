import { Router } from 'express';
import {
    createGroup,
    getGroups,
    addMemberToGroup,
    addQuestionToGroup,
    getGroupQuestions,
} from '../controllers/groupController';

const router = Router();

router.get('/', getGroups);
router.post('/', createGroup);

router.post('/:groupId/members/:userId', addMemberToGroup);
router.post('/:groupId/questions/:questionId', addQuestionToGroup);
router.get('/:groupId/questions', getGroupQuestions);

export default router;
