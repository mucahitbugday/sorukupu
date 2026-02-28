import { Router } from 'express';
import { login, register } from '../controllers/authController';

const router = Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Yeni kullanıcı kaydı
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - UserName
 *               - Email
 *               - Password
 *             properties:
 *               UserName:
 *                 type: string
 *                 example: johndoe
 *               Email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               Password:
 *                 type: string
 *                 format: password
 *                 example: securePassword123
 *     responses:
 *       201:
 *         description: Kayıt başarılı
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
 *                         token:
 *                           type: string
 *                           description: JWT token
 *                         user:
 *                           $ref: '#/components/schemas/User'
 *       400:
 *         description: Geçersiz istek
 *       409:
 *         description: Kullanıcı zaten mevcut
 */
router.post('/register', register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Kullanıcı girişi
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Password
 *             properties:
 *               Email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               UserName:
 *                 type: string
 *                 example: johndoe
 *               Password:
 *                 type: string
 *                 format: password
 *                 example: securePassword123
 *             description: Email veya UserName'den biri zorunludur
 *     responses:
 *       200:
 *         description: Giriş başarılı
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
 *                         token:
 *                           type: string
 *                           description: JWT token
 *                         user:
 *                           $ref: '#/components/schemas/User'
 *       400:
 *         description: Geçersiz istek
 *       401:
 *         description: Geçersiz kullanıcı bilgileri
 */
router.post('/login', login);

export default router;
