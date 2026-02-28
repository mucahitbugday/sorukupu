import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';
import { Notification, User } from '../entities';

const notificationRepository = AppDataSource.getRepository(Notification);
const userRepository = AppDataSource.getRepository(User);

export const getAllNotifications = async (_req: Request, res: Response) => {
    try {
        const notifications = await notificationRepository.find({ relations: ['User'], order: { CreatedAt: 'DESC' } });
        return res.json(APIResponse.success(notifications, 'Bildirimler getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Bildirimler alınırken hata oluştu'));
    }
};

export const getNotificationById = async (req: Request, res: Response) => {
    try {
        const notification = await notificationRepository.findOne({ where: { NotificationID: req.params.id }, relations: ['User'] });

        if (!notification) {
            return res.status(404).json(APIResponse.warning('Bildirim bulunamadı'));
        }

        return res.json(APIResponse.success(notification, 'Bildirim getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Bildirim alınırken hata oluştu'));
    }
};

export const createNotification = async (req: Request, res: Response) => {
    try {
        const { UserID, Type, Content, IsRead } = req.body;

        if (!UserID || !Type) {
            return res.status(400).json(APIResponse.warning('UserID ve Type zorunludur'));
        }

        const user = await userRepository.findOneBy({ UserID: String(UserID) });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        const notification = notificationRepository.create({
            User: user,
            Type: String(Type).trim(),
            Content: Content ? String(Content).trim() : null,
            IsRead: Boolean(IsRead),
        });

        const saved = await notificationRepository.save(notification);
        return res.status(201).json(APIResponse.success(saved, 'Bildirim oluşturuldu'));
    } catch {
        return res.status(500).json(APIResponse.error('Bildirim oluşturulurken hata oluştu'));
    }
};

export const updateNotification = async (req: Request, res: Response) => {
    try {
        const notification = await notificationRepository.findOne({
            where: { NotificationID: req.params.id },
            relations: ['User'],
        });

        if (!notification) {
            return res.status(404).json(APIResponse.warning('Bildirim bulunamadı'));
        }

        if (req.body.Type) {
            notification.Type = String(req.body.Type).trim();
        }

        if (req.body.Content !== undefined) {
            notification.Content = req.body.Content ? String(req.body.Content).trim() : null;
        }

        if (req.body.IsRead !== undefined) {
            notification.IsRead = Boolean(req.body.IsRead);
        }

        if (req.body.UserID) {
            const user = await userRepository.findOneBy({ UserID: String(req.body.UserID) });
            if (!user) {
                return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
            }
            notification.User = user;
        }

        const saved = await notificationRepository.save(notification);
        return res.json(APIResponse.success(saved, 'Bildirim güncellendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Bildirim güncellenirken hata oluştu'));
    }
};

export const deleteNotification = async (req: Request, res: Response) => {
    try {
        const notification = await notificationRepository.findOneBy({ NotificationID: req.params.id });

        if (!notification) {
            return res.status(404).json(APIResponse.warning('Bildirim bulunamadı'));
        }

        await notificationRepository.remove(notification);
        return res.json(APIResponse.success(null, 'Bildirim silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Bildirim silinirken hata oluştu'));
    }
};

export const getNotificationsByUserId = async (req: Request, res: Response) => {
    try {
        const user = await userRepository.findOneBy({ UserID: req.params.userId });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        const notifications = await notificationRepository.find({
            where: { User: { UserID: req.params.userId } },
            relations: ['User'],
            order: { CreatedAt: 'DESC' },
        });

        return res.json(APIResponse.success(notifications, 'Kullanıcı bildirimleri getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kullanıcı bildirimleri alınırken hata oluştu'));
    }
};
