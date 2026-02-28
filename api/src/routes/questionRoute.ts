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

/**
 * @swagger
 * /questions:
 *   get:
 *     summary: Tüm soruları listele
 *     tags: [Questions]
 *     responses:
 *       200:
 *         description: Sorular başarıyla getirildi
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
 *                         $ref: '#/components/schemas/Question'
 */
router.get('/', getQuestions);

/**
 * @swagger
 * /questions:
 *   post:
 *     summary: Yeni soru oluştur
 *     tags: [Questions]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - Content
 *               - AuthorID
 *               - CategoryID
 *               - ExamTypeID
 *             properties:
 *               Content:
 *                 type: string
 *                 description: Soru içeriği
 *               AuthorID:
 *                 type: string
 *                 format: uuid
 *                 description: Yazar kullanıcı ID
 *               CategoryID:
 *                 type: string
 *                 format: uuid
 *                 description: Kategori ID
 *               ExamTypeID:
 *                 type: string
 *                 format: uuid
 *                 description: Sınav tipi ID
 *               Image:
 *                 type: string
 *                 format: binary
 *                 description: Soru görseli (opsiyonel)
 *     responses:
 *       201:
 *         description: Soru başarıyla oluşturuldu
 *       400:
 *         description: Geçersiz istek
 */
router.post('/', questionImageUpload.single('Image'), createQuestion);

/**
 * @swagger
 * /questions/{id}:
 *   get:
 *     summary: Belirli bir soruyu getir
 *     tags: [Questions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Soru başarıyla getirildi
 *       404:
 *         description: Soru bulunamadı
 */
router.get('/:id', getQuestionById);

router.put('/:id', updateQuestion);
router.delete('/:id', deleteQuestion);

/**
 * @swagger
 * /questions/{id}/comments:
 *   get:
 *     summary: Sorunun yorumlarını getir
 *     tags: [Questions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Yorumlar başarıyla getirildi
 */
router.get('/:id/comments', getQuestionComments);
router.get('/:id/likes', getQuestionLikes);
router.get('/:id/groups', getQuestionGroups);
router.get('/:id/hashtags', getQuestionHashtags);

/**
 * @swagger
 * /questions/{questionId}/comments:
 *   post:
 *     summary: Soruya yorum ekle
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - UserID
 *               - Content
 *             properties:
 *               UserID:
 *                 type: string
 *                 format: uuid
 *               Content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Yorum başarıyla eklendi
 */
router.post('/:questionId/comments', createComment);

/**
 * @swagger
 * /questions/{questionId}/likes/toggle:
 *   post:
 *     summary: Soruyu beğen/beğeniyi kaldır
 *     tags: [Likes]
 *     parameters:
 *       - in: path
 *         name: questionId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - UserID
 *             properties:
 *               UserID:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Beğeni durumu değiştirildi
 */
router.post('/:questionId/likes/toggle', toggleLike);

export default router;
