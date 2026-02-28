import { Router } from 'express';
import {
    createGroup,
    getGroups,
    getGroupById,
    updateGroup,
    deleteGroup,
    addMemberToGroup,
    addQuestionToGroup,
    getGroupQuestions,
    getGroupMembers,
} from '../controllers/groupController';

const router = Router();

router.get('/', getGroups);
router.post('/', createGroup);
router.get('/:id', getGroupById);
router.put('/:id', updateGroup);
router.delete('/:id', deleteGroup);

router.post('/:groupId/members/:userId', addMemberToGroup);
router.get('/:groupId/members', getGroupMembers);
router.post('/:groupId/questions/:questionId', addQuestionToGroup);
router.get('/:groupId/questions', getGroupQuestions);

export default router;
