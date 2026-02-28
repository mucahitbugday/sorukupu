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

/**
 * @swagger
 * /taxonomy/categories:
 *   get:
 *     summary: Tüm kategorileri listele
 *     tags: [Taxonomy]
 *     responses:
 *       200:
 *         description: Kategoriler başarıyla getirildi
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Category'
 */
router.get('/categories', getCategories);

router.post('/categories', createCategory);
router.get('/categories/:id', getCategoryById);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

/**
 * @swagger
 * /taxonomy/exam-types:
 *   get:
 *     summary: Tüm sınav tiplerini listele
 *     tags: [Taxonomy]
 *     responses:
 *       200:
 *         description: Sınav tipleri başarıyla getirildi
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/ExamType'
 */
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
