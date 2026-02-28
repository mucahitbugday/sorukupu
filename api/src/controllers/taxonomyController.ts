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
