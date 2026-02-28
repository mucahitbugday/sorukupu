import { Router } from 'express';
import {
    getAllNotifications,
    getNotificationById,
    createNotification,
    updateNotification,
    deleteNotification,
    getNotificationsByUserId,
} from '../controllers/notificationController';

const router = Router();

router.get('/', getAllNotifications);
router.get('/:id', getNotificationById);
router.post('/', createNotification);
router.put('/:id', updateNotification);
router.delete('/:id', deleteNotification);
router.get('/user/:userId', getNotificationsByUserId);

export default router;
