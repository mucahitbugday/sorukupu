import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';
import { PostLike, Question, User } from '../entities';

const likeRepository = AppDataSource.getRepository(PostLike);
const questionRepository = AppDataSource.getRepository(Question);
const userRepository = AppDataSource.getRepository(User);

export const toggleLike = async (req: Request, res: Response) => {
    try {
        const { UserID } = req.body;
        const { questionId } = req.params;

        if (!UserID) {
            return res.status(400).json(APIResponse.warning('UserID zorunludur'));
        }

        const [user, question] = await Promise.all([
            userRepository.findOneBy({ UserID: String(UserID) }),
            questionRepository.findOneBy({ QuestionID: questionId }),
        ]);

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        const existingLike = await likeRepository.findOne({
            where: {
                User: { UserID: user.UserID },
                Question: { QuestionID: question.QuestionID },
            },
            relations: ['User', 'Question'],
        });

        if (existingLike) {
            await likeRepository.remove(existingLike);
            return res.json(APIResponse.success({ liked: false }, 'Beğeni kaldırıldı'));
        }

        const like = likeRepository.create({ User: user, Question: question });
        await likeRepository.save(like);

        return res.status(201).json(APIResponse.success({ liked: true }, 'Soru beğenildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Beğeni işlemi sırasında hata oluştu'));
    }
};
