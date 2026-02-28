import { Router } from 'express';
import {
    getCategories,
    createCategory,
    getCategoryById,
    updateCategory,
    deleteCategory,
    getExamTypes,
    createExamType,
    getExamTypeById,
    updateExamType,
    deleteExamType,
    getHashtags,
    createHashtag,
    getHashtagById,
    updateHashtag,
    deleteHashtag,
    getHashtagQuestions,
} from '../controllers/taxonomyController';

const router = Router();

router.get('/categories', getCategories);
router.post('/categories', createCategory);
router.get('/categories/:id', getCategoryById);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

router.get('/exam-types', getExamTypes);
router.post('/exam-types', createExamType);
router.get('/exam-types/:id', getExamTypeById);
router.put('/exam-types/:id', updateExamType);
router.delete('/exam-types/:id', deleteExamType);

router.get('/hashtags', getHashtags);
router.post('/hashtags', createHashtag);
router.get('/hashtags/:id', getHashtagById);
router.put('/hashtags/:id', updateHashtag);
router.delete('/hashtags/:id', deleteHashtag);
router.get('/hashtags/:id/questions', getHashtagQuestions);

export default router;
