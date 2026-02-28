import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';
import { PostLike, Question, User } from '../entities';

const likeRepository = AppDataSource.getRepository(PostLike);
const questionRepository = AppDataSource.getRepository(Question);
const userRepository = AppDataSource.getRepository(User);

export const getAllLikes = async (_req: Request, res: Response) => {
    try {
        const likes = await likeRepository.find({ relations: ['User', 'Question'], order: { CreatedAt: 'DESC' } });
        return res.json(APIResponse.success(likes, 'Beğeniler getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Beğeniler alınırken hata oluştu'));
    }
};

export const getLikeById = async (req: Request, res: Response) => {
    try {
        const like = await likeRepository.findOne({
            where: { LikeID: req.params.id },
            relations: ['User', 'Question'],
        });

        if (!like) {
            return res.status(404).json(APIResponse.warning('Beğeni bulunamadı'));
        }

        return res.json(APIResponse.success(like, 'Beğeni getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Beğeni alınırken hata oluştu'));
    }
};

export const createLike = async (req: Request, res: Response) => {
    try {
        const { UserID, QuestionID } = req.body;

        if (!UserID || !QuestionID) {
            return res.status(400).json(APIResponse.warning('UserID ve QuestionID zorunludur'));
        }

        const [user, question] = await Promise.all([
            userRepository.findOneBy({ UserID: String(UserID) }),
            questionRepository.findOneBy({ QuestionID: String(QuestionID) }),
        ]);

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        const duplicate = await likeRepository.findOne({
            where: {
                User: { UserID: user.UserID },
                Question: { QuestionID: question.QuestionID },
            },
            relations: ['User', 'Question'],
        });

        if (duplicate) {
            return res.status(409).json(APIResponse.warning('Bu kullanıcı soruyu zaten beğenmiş'));
        }

        const like = likeRepository.create({ User: user, Question: question });
        const saved = await likeRepository.save(like);

        return res.status(201).json(APIResponse.success(saved, 'Beğeni oluşturuldu'));
    } catch {
        return res.status(500).json(APIResponse.error('Beğeni oluşturulurken hata oluştu'));
    }
};

export const updateLike = async (req: Request, res: Response) => {
    try {
        const { UserID, QuestionID } = req.body;
        const like = await likeRepository.findOne({
            where: { LikeID: req.params.id },
            relations: ['User', 'Question'],
        });

        if (!like) {
            return res.status(404).json(APIResponse.warning('Beğeni bulunamadı'));
        }

        if (UserID) {
            const user = await userRepository.findOneBy({ UserID: String(UserID) });
            if (!user) {
                return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
            }
            like.User = user;
        }

        if (QuestionID) {
            const question = await questionRepository.findOneBy({ QuestionID: String(QuestionID) });
            if (!question) {
                return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
            }
            like.Question = question;
        }

        const saved = await likeRepository.save(like);
        return res.json(APIResponse.success(saved, 'Beğeni güncellendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Beğeni güncellenirken hata oluştu'));
    }
};

export const deleteLike = async (req: Request, res: Response) => {
    try {
        const like = await likeRepository.findOneBy({ LikeID: req.params.id });

        if (!like) {
            return res.status(404).json(APIResponse.warning('Beğeni bulunamadı'));
        }

        await likeRepository.remove(like);
        return res.json(APIResponse.success(null, 'Beğeni silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Beğeni silinirken hata oluştu'));
    }
};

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
