import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';
import { User, Question } from '../entities';

const userRepository = AppDataSource.getRepository(User);
const questionRepository = AppDataSource.getRepository(Question);

export const addToLibrary = async (req: Request, res: Response) => {
    try {
        const { userId, questionId } = req.params;
        const user = await userRepository.findOne({ where: { UserID: userId }, relations: ['Library'] });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        const question = await questionRepository.findOneBy({ QuestionID: questionId });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        if (user.Library.some(item => item.QuestionID === question.QuestionID)) {
            return res.status(409).json(APIResponse.warning('Soru zaten kütüphanede'));
        }

        user.Library.push(question);
        await userRepository.save(user);

        return res.json(APIResponse.success(null, 'Soru kütüphaneye eklendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kütüphaneye ekleme sırasında hata oluştu'));
    }
};

export const removeFromLibrary = async (req: Request, res: Response) => {
    try {
        const { userId, questionId } = req.params;
        const user = await userRepository.findOne({ where: { UserID: userId }, relations: ['Library'] });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        user.Library = user.Library.filter(item => item.QuestionID !== questionId);
        await userRepository.save(user);

        return res.json(APIResponse.success(null, 'Soru kütüphaneden kaldırıldı'));
    } catch {
        return res.status(500).json(APIResponse.error('Kütüphaneden kaldırma sırasında hata oluştu'));
    }
};

export const getUserLibrary = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const user = await userRepository.findOne({
            where: { UserID: userId },
            relations: ['Library', 'Library.Author', 'Library.Category', 'Library.ExamType', 'Library.Hashtags'],
        });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        return res.json(APIResponse.success(user.Library, 'Kullanıcı kütüphanesi getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kütüphane alınırken hata oluştu'));
    }
};
