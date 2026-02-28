import { Router } from 'express';
import { healthCheck } from '../controllers/healthController';
import { errorMiddleware } from '../middlewares/errorMiddleware';

const router = Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Sistem sağlık kontrolü
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Sistem sağlıklı çalışıyor
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         status:
 *                           type: string
 *                           example: OK
 *                         database:
 *                           type: string
 *                           example: Connected
 *                         orm:
 *                           type: string
 *                           example: TypeORM
 */
router.get('/', errorMiddleware, healthCheck);

export default router;