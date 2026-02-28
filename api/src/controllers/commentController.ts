import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';
import { Comment, Question, User } from '../entities';

const commentRepository = AppDataSource.getRepository(Comment);
const questionRepository = AppDataSource.getRepository(Question);
const userRepository = AppDataSource.getRepository(User);

const mapComment = (comment: Comment) => ({
    CommentID: comment.CommentID,
    Content: comment.Content,
    CreatedAt: comment.CreatedAt,
    User: comment.User
        ? {
            UserID: comment.User.UserID,
            UserName: comment.User.UserName,
        }
        : null,
    QuestionID: comment.Question?.QuestionID ?? null,
});

export const getAllComments = async (_req: Request, res: Response) => {
    try {
        const comments = await commentRepository.find({
            relations: ['User', 'Question'],
            order: { CreatedAt: 'DESC' },
        });

        return res.json(APIResponse.success(comments.map(mapComment), 'Yorumlar getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Yorumlar alınırken hata oluştu'));
    }
};

export const getCommentById = async (req: Request, res: Response) => {
    try {
        const comment = await commentRepository.findOne({
            where: { CommentID: req.params.id },
            relations: ['User', 'Question'],
        });

        if (!comment) {
            return res.status(404).json(APIResponse.warning('Yorum bulunamadı'));
        }

        return res.json(APIResponse.success(mapComment(comment), 'Yorum getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Yorum alınırken hata oluştu'));
    }
};

export const getCommentsByQuestionId = async (req: Request, res: Response) => {
    try {
        const question = await questionRepository.findOneBy({ QuestionID: req.params.questionId });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        const comments = await commentRepository.find({
            where: { Question: { QuestionID: req.params.questionId } },
            relations: ['User', 'Question'],
            order: { CreatedAt: 'DESC' },
        });

        return res.json(APIResponse.success(comments.map(mapComment), 'Yorumlar getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Yorumlar alınırken hata oluştu'));
    }
};

export const createComment = async (req: Request, res: Response) => {
    try {
        const { UserID, Content } = req.body;
        const { questionId } = req.params;

        if (!UserID || !Content) {
            return res.status(400).json(APIResponse.warning('UserID ve Content zorunludur'));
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

        const comment = commentRepository.create({
            Content: String(Content).trim(),
            User: user,
            Question: question,
        });

        const saved = await commentRepository.save(comment);
        const withRelations = await commentRepository.findOne({
            where: { CommentID: saved.CommentID },
            relations: ['User', 'Question'],
        });

        return res.status(201).json(APIResponse.success(withRelations ? mapComment(withRelations) : saved, 'Yorum oluşturuldu'));
    } catch {
        return res.status(500).json(APIResponse.error('Yorum oluşturulurken hata oluştu'));
    }
};

export const updateComment = async (req: Request, res: Response) => {
    try {
        const { Content, UserID, QuestionID } = req.body;
        const comment = await commentRepository.findOne({
            where: { CommentID: req.params.id },
            relations: ['User', 'Question'],
        });

        if (!comment) {
            return res.status(404).json(APIResponse.warning('Yorum bulunamadı'));
        }

        if (Content) {
            comment.Content = String(Content).trim();
        }

        if (UserID) {
            const user = await userRepository.findOneBy({ UserID: String(UserID) });
            if (!user) {
                return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
            }
            comment.User = user;
        }

        if (QuestionID) {
            const question = await questionRepository.findOneBy({ QuestionID: String(QuestionID) });
            if (!question) {
                return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
            }
            comment.Question = question;
        }

        const saved = await commentRepository.save(comment);
        const withRelations = await commentRepository.findOne({
            where: { CommentID: saved.CommentID },
            relations: ['User', 'Question'],
        });

        return res.json(APIResponse.success(withRelations ? mapComment(withRelations) : saved, 'Yorum güncellendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Yorum güncellenirken hata oluştu'));
    }
};

export const deleteComment = async (req: Request, res: Response) => {
    try {
        const comment = await commentRepository.findOneBy({ CommentID: req.params.id });

        if (!comment) {
            return res.status(404).json(APIResponse.warning('Yorum bulunamadı'));
        }

        await commentRepository.remove(comment);
        return res.json(APIResponse.success(null, 'Yorum silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Yorum silinirken hata oluştu'));
    }
};
