import { Request, Response } from 'express';
import { In } from 'typeorm';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';
import { User, Category, ExamType, Hashtag, Question } from '../entities';

const questionRepository = AppDataSource.getRepository(Question);
const userRepository = AppDataSource.getRepository(User);
const categoryRepository = AppDataSource.getRepository(Category);
const examTypeRepository = AppDataSource.getRepository(ExamType);
const hashtagRepository = AppDataSource.getRepository(Hashtag);

const mapQuestion = (question: Question) => ({
    QuestionID: question.QuestionID,
    Content: question.Content,
    ImageUrl: question.ImageUrl ?? null,
    CreatedAt: question.CreatedAt,
    Author: question.Author
        ? {
            UserID: question.Author.UserID,
            UserName: question.Author.UserName,
            Email: question.Author.Email,
        }
        : null,
    Category: question.Category,
    ExamType: question.ExamType,
    Hashtags: question.Hashtags ?? [],
    CommentCount: question.Comments?.length ?? 0,
    LikeCount: question.Likes?.length ?? 0,
});

export const getQuestions = async (_req: Request, res: Response) => {
    try {
        const questions = await questionRepository.find({
            relations: ['Author', 'Category', 'ExamType', 'Hashtags', 'Comments', 'Likes'],
            order: { CreatedAt: 'DESC' },
        });

        return res.json(APIResponse.success(questions.map(mapQuestion), 'Sorular getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Sorular alınırken hata oluştu'));
    }
};

export const getQuestionById = async (req: Request, res: Response) => {
    try {
        const question = await questionRepository.findOne({
            where: { QuestionID: req.params.id },
            relations: ['Author', 'Category', 'ExamType', 'Hashtags', 'Comments', 'Comments.User', 'Likes'],
        });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        return res.json(APIResponse.success(mapQuestion(question), 'Soru getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru alınırken hata oluştu'));
    }
};

export const createQuestion = async (req: Request, res: Response) => {
    try {
        const { Content, AuthorID, CategoryID, ExamTypeID, HashtagIDs } = req.body;

        if (!Content || !AuthorID || !CategoryID || !ExamTypeID) {
            return res.status(400).json(APIResponse.warning('Content, AuthorID, CategoryID ve ExamTypeID zorunludur'));
        }

        const [author, category, examType] = await Promise.all([
            userRepository.findOneBy({ UserID: String(AuthorID) }),
            categoryRepository.findOneBy({ CategoryID: String(CategoryID) }),
            examTypeRepository.findOneBy({ ExamTypeID: String(ExamTypeID) }),
        ]);

        if (!author) {
            return res.status(404).json(APIResponse.warning('Yazar kullanıcı bulunamadı'));
        }

        if (!category) {
            return res.status(404).json(APIResponse.warning('Kategori bulunamadı'));
        }

        if (!examType) {
            return res.status(404).json(APIResponse.warning('Sınav tipi bulunamadı'));
        }

        let hashtags: Hashtag[] = [];

        if (Array.isArray(HashtagIDs) && HashtagIDs.length > 0) {
            hashtags = await hashtagRepository.find({ where: { HashtagID: In(HashtagIDs.map((item: string) => String(item))) } });
        }

        const question = questionRepository.create({
            Content: String(Content).trim(),
            ImageUrl: req.file ? `/uploads/questions/${req.file.filename}` : null,
            Author: author,
            Category: category,
            ExamType: examType,
            Hashtags: hashtags,
        });

        const saved = await questionRepository.save(question);
        const withRelations = await questionRepository.findOne({
            where: { QuestionID: saved.QuestionID },
            relations: ['Author', 'Category', 'ExamType', 'Hashtags', 'Comments', 'Likes'],
        });

        return res.status(201).json(APIResponse.success(withRelations ? mapQuestion(withRelations) : saved, 'Soru oluşturuldu'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru oluşturulurken hata oluştu'));
    }
};

export const updateQuestion = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { Content, CategoryID, ExamTypeID, HashtagIDs } = req.body;

        const question = await questionRepository.findOne({
            where: { QuestionID: id },
            relations: ['Hashtags'],
        });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        if (Content) {
            question.Content = String(Content).trim();
        }

        if (CategoryID) {
            const category = await categoryRepository.findOneBy({ CategoryID: String(CategoryID) });
            if (!category) {
                return res.status(404).json(APIResponse.warning('Kategori bulunamadı'));
            }
            question.Category = category;
        }

        if (ExamTypeID) {
            const examType = await examTypeRepository.findOneBy({ ExamTypeID: String(ExamTypeID) });
            if (!examType) {
                return res.status(404).json(APIResponse.warning('Sınav tipi bulunamadı'));
            }
            question.ExamType = examType;
        }

        if (Array.isArray(HashtagIDs)) {
            question.Hashtags = HashtagIDs.length > 0
                ? await hashtagRepository.find({ where: { HashtagID: In(HashtagIDs.map((item: string) => String(item))) } })
                : [];
        }

        await questionRepository.save(question);

        const withRelations = await questionRepository.findOne({
            where: { QuestionID: id },
            relations: ['Author', 'Category', 'ExamType', 'Hashtags', 'Comments', 'Likes'],
        });

        return res.json(APIResponse.success(withRelations ? mapQuestion(withRelations) : question, 'Soru güncellendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru güncellenirken hata oluştu'));
    }
};

export const deleteQuestion = async (req: Request, res: Response) => {
    try {
        const question = await questionRepository.findOneBy({ QuestionID: req.params.id });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        await questionRepository.remove(question);
        return res.json(APIResponse.success(null, 'Soru silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru silinirken hata oluştu'));
    }
};

export const getQuestionComments = async (req: Request, res: Response) => {
    try {
        const question = await questionRepository.findOne({
            where: { QuestionID: req.params.id },
            relations: ['Comments', 'Comments.User'],
        });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        return res.json(APIResponse.success(question.Comments, 'Soru yorumları getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru yorumları alınırken hata oluştu'));
    }
};

export const getQuestionLikes = async (req: Request, res: Response) => {
    try {
        const question = await questionRepository.findOne({
            where: { QuestionID: req.params.id },
            relations: ['Likes', 'Likes.User'],
        });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        return res.json(APIResponse.success(question.Likes, 'Soru beğenileri getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru beğenileri alınırken hata oluştu'));
    }
};

export const getQuestionGroups = async (req: Request, res: Response) => {
    try {
        const question = await questionRepository.findOne({
            where: { QuestionID: req.params.id },
            relations: ['Groups', 'Groups.Members'],
        });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        return res.json(APIResponse.success(question.Groups, 'Sorunun grupları getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru grupları alınırken hata oluştu'));
    }
};

export const getQuestionHashtags = async (req: Request, res: Response) => {
    try {
        const question = await questionRepository.findOne({
            where: { QuestionID: req.params.id },
            relations: ['Hashtags'],
        });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        return res.json(APIResponse.success(question.Hashtags, 'Sorunun hashtagleri getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru hashtagleri alınırken hata oluştu'));
    }
};
