import { Router } from 'express';
import {
    getCategories,
    createCategory,
    getExamTypes,
    createExamType,
    getHashtags,
    createHashtag,
} from '../controllers/taxonomyController';

const router = Router();

router.get('/categories', getCategories);
router.post('/categories', createCategory);

router.get('/exam-types', getExamTypes);
router.post('/exam-types', createExamType);

router.get('/hashtags', getHashtags);
router.post('/hashtags', createHashtag);

export default router;
