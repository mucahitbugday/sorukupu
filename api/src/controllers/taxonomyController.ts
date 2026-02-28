import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { Category, ExamType, Hashtag } from '../entities';
import { APIResponse } from '../types/apiModel';

const categoryRepository = AppDataSource.getRepository(Category);
const examTypeRepository = AppDataSource.getRepository(ExamType);
const hashtagRepository = AppDataSource.getRepository(Hashtag);

export const getCategories = async (_req: Request, res: Response) => {
    try {
        const categories = await categoryRepository.find({ order: { Name: 'ASC' } });
        return res.json(APIResponse.success(categories, 'Kategoriler getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kategoriler alınırken hata oluştu'));
    }
};

export const createCategory = async (req: Request, res: Response) => {
    try {
        const { Name } = req.body;

        if (!Name) {
            return res.status(400).json(APIResponse.warning('Name alanı zorunludur'));
        }

        const category = categoryRepository.create({ Name: String(Name).trim() });
        await categoryRepository.save(category);

        return res.status(201).json(APIResponse.success(category, 'Kategori oluşturuldu'));
    } catch (error: any) {
        if (error.code === '23505') {
            return res.status(409).json(APIResponse.error('Kategori zaten mevcut'));
        }

        return res.status(500).json(APIResponse.error('Kategori oluşturulurken hata oluştu'));
    }
};

export const getCategoryById = async (req: Request, res: Response) => {
    try {
        const category = await categoryRepository.findOneBy({ CategoryID: req.params.id });

        if (!category) {
            return res.status(404).json(APIResponse.warning('Kategori bulunamadı'));
        }

        return res.json(APIResponse.success(category, 'Kategori getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kategori alınırken hata oluştu'));
    }
};

export const updateCategory = async (req: Request, res: Response) => {
    try {
        const category = await categoryRepository.findOneBy({ CategoryID: req.params.id });

        if (!category) {
            return res.status(404).json(APIResponse.warning('Kategori bulunamadı'));
        }

        if (req.body.Name) {
            category.Name = String(req.body.Name).trim();
        }

        await categoryRepository.save(category);
        return res.json(APIResponse.success(category, 'Kategori güncellendi'));
    } catch (error: any) {
        if (error.code === '23505') {
            return res.status(409).json(APIResponse.error('Kategori zaten mevcut'));
        }
        return res.status(500).json(APIResponse.error('Kategori güncellenirken hata oluştu'));
    }
};

export const deleteCategory = async (req: Request, res: Response) => {
    try {
        const category = await categoryRepository.findOneBy({ CategoryID: req.params.id });

        if (!category) {
            return res.status(404).json(APIResponse.warning('Kategori bulunamadı'));
        }

        await categoryRepository.remove(category);
        return res.json(APIResponse.success(null, 'Kategori silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kategori silinirken hata oluştu'));
    }
};

export const getExamTypes = async (_req: Request, res: Response) => {
    try {
        const examTypes = await examTypeRepository.find({ order: { Name: 'ASC' } });
        return res.json(APIResponse.success(examTypes, 'Sınav tipleri getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Sınav tipleri alınırken hata oluştu'));
    }
};

export const createExamType = async (req: Request, res: Response) => {
    try {
        const { Name } = req.body;

        if (!Name) {
            return res.status(400).json(APIResponse.warning('Name alanı zorunludur'));
        }

        const examType = examTypeRepository.create({ Name: String(Name).trim() });
        await examTypeRepository.save(examType);

        return res.status(201).json(APIResponse.success(examType, 'Sınav tipi oluşturuldu'));
    } catch (error: any) {
        if (error.code === '23505') {
            return res.status(409).json(APIResponse.error('Sınav tipi zaten mevcut'));
        }

        return res.status(500).json(APIResponse.error('Sınav tipi oluşturulurken hata oluştu'));
    }
};

export const getExamTypeById = async (req: Request, res: Response) => {
    try {
        const examType = await examTypeRepository.findOneBy({ ExamTypeID: req.params.id });

        if (!examType) {
            return res.status(404).json(APIResponse.warning('Sınav tipi bulunamadı'));
        }

        return res.json(APIResponse.success(examType, 'Sınav tipi getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Sınav tipi alınırken hata oluştu'));
    }
};

export const updateExamType = async (req: Request, res: Response) => {
    try {
        const examType = await examTypeRepository.findOneBy({ ExamTypeID: req.params.id });

        if (!examType) {
            return res.status(404).json(APIResponse.warning('Sınav tipi bulunamadı'));
        }

        if (req.body.Name) {
            examType.Name = String(req.body.Name).trim();
        }

        await examTypeRepository.save(examType);
        return res.json(APIResponse.success(examType, 'Sınav tipi güncellendi'));
    } catch (error: any) {
        if (error.code === '23505') {
            return res.status(409).json(APIResponse.error('Sınav tipi zaten mevcut'));
        }
        return res.status(500).json(APIResponse.error('Sınav tipi güncellenirken hata oluştu'));
    }
};

export const deleteExamType = async (req: Request, res: Response) => {
    try {
        const examType = await examTypeRepository.findOneBy({ ExamTypeID: req.params.id });

        if (!examType) {
            return res.status(404).json(APIResponse.warning('Sınav tipi bulunamadı'));
        }

        await examTypeRepository.remove(examType);
        return res.json(APIResponse.success(null, 'Sınav tipi silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Sınav tipi silinirken hata oluştu'));
    }
};

export const getHashtags = async (_req: Request, res: Response) => {
    try {
        const hashtags = await hashtagRepository.find({ order: { Name: 'ASC' } });
        return res.json(APIResponse.success(hashtags, 'Hashtagler getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Hashtagler alınırken hata oluştu'));
    }
};

export const createHashtag = async (req: Request, res: Response) => {
    try {
        const { Name } = req.body;

        if (!Name) {
            return res.status(400).json(APIResponse.warning('Name alanı zorunludur'));
        }

        const hashtag = hashtagRepository.create({ Name: String(Name).trim() });
        await hashtagRepository.save(hashtag);

        return res.status(201).json(APIResponse.success(hashtag, 'Hashtag oluşturuldu'));
    } catch (error: any) {
        if (error.code === '23505') {
            return res.status(409).json(APIResponse.error('Hashtag zaten mevcut'));
        }

        return res.status(500).json(APIResponse.error('Hashtag oluşturulurken hata oluştu'));
    }
};

export const getHashtagById = async (req: Request, res: Response) => {
    try {
        const hashtag = await hashtagRepository.findOneBy({ HashtagID: req.params.id });

        if (!hashtag) {
            return res.status(404).json(APIResponse.warning('Hashtag bulunamadı'));
        }

        return res.json(APIResponse.success(hashtag, 'Hashtag getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Hashtag alınırken hata oluştu'));
    }
};

export const updateHashtag = async (req: Request, res: Response) => {
    try {
        const hashtag = await hashtagRepository.findOneBy({ HashtagID: req.params.id });

        if (!hashtag) {
            return res.status(404).json(APIResponse.warning('Hashtag bulunamadı'));
        }

        if (req.body.Name) {
            hashtag.Name = String(req.body.Name).trim();
        }

        await hashtagRepository.save(hashtag);
        return res.json(APIResponse.success(hashtag, 'Hashtag güncellendi'));
    } catch (error: any) {
        if (error.code === '23505') {
            return res.status(409).json(APIResponse.error('Hashtag zaten mevcut'));
        }
        return res.status(500).json(APIResponse.error('Hashtag güncellenirken hata oluştu'));
    }
};

export const deleteHashtag = async (req: Request, res: Response) => {
    try {
        const hashtag = await hashtagRepository.findOneBy({ HashtagID: req.params.id });

        if (!hashtag) {
            return res.status(404).json(APIResponse.warning('Hashtag bulunamadı'));
        }

        await hashtagRepository.remove(hashtag);
        return res.json(APIResponse.success(null, 'Hashtag silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Hashtag silinirken hata oluştu'));
    }
};

export const getHashtagQuestions = async (req: Request, res: Response) => {
    try {
        const hashtag = await hashtagRepository.findOne({
            where: { HashtagID: req.params.id },
            relations: ['Questions', 'Questions.Author', 'Questions.Category', 'Questions.ExamType'],
        });

        if (!hashtag) {
            return res.status(404).json(APIResponse.warning('Hashtag bulunamadı'));
        }

        return res.json(APIResponse.success(hashtag.Questions, 'Hashtag soruları getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Hashtag soruları alınırken hata oluştu'));
    }
};
