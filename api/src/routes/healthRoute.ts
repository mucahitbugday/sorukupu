import { Router } from 'express';
import { healthCheck } from '../controllers/healthController';
import { errorMiddleware } from '../middlewares/errorMiddleware';

const router = Router();

router.get('/', errorMiddleware, healthCheck);

export default router;