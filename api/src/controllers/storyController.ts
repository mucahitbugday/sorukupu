import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';
import { Story, User } from '../entities';

const storyRepository = AppDataSource.getRepository(Story);
const userRepository = AppDataSource.getRepository(User);

export const getAllStories = async (_req: Request, res: Response) => {
    try {
        const stories = await storyRepository.find({ relations: ['User'], order: { CreatedAt: 'DESC' } });
        return res.json(APIResponse.success(stories, 'Story kayıtları getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Story kayıtları alınırken hata oluştu'));
    }
};

export const getStoryById = async (req: Request, res: Response) => {
    try {
        const story = await storyRepository.findOne({ where: { StoryID: req.params.id }, relations: ['User'] });

        if (!story) {
            return res.status(404).json(APIResponse.warning('Story bulunamadı'));
        }

        return res.json(APIResponse.success(story, 'Story getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Story alınırken hata oluştu'));
    }
};

export const createStory = async (req: Request, res: Response) => {
    try {
        const { UserID, Content, ExpireAt } = req.body;

        if (!UserID || !Content) {
            return res.status(400).json(APIResponse.warning('UserID ve Content zorunludur'));
        }

        const user = await userRepository.findOneBy({ UserID: String(UserID) });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        const story = storyRepository.create({
            User: user,
            Content: String(Content).trim(),
            ExpireAt: ExpireAt ? new Date(ExpireAt) : null,
        });

        const saved = await storyRepository.save(story);
        return res.status(201).json(APIResponse.success(saved, 'Story oluşturuldu'));
    } catch {
        return res.status(500).json(APIResponse.error('Story oluşturulurken hata oluştu'));
    }
};

export const updateStory = async (req: Request, res: Response) => {
    try {
        const story = await storyRepository.findOne({ where: { StoryID: req.params.id }, relations: ['User'] });

        if (!story) {
            return res.status(404).json(APIResponse.warning('Story bulunamadı'));
        }

        if (req.body.Content) {
            story.Content = String(req.body.Content).trim();
        }

        if (req.body.ExpireAt !== undefined) {
            story.ExpireAt = req.body.ExpireAt ? new Date(req.body.ExpireAt) : null;
        }

        if (req.body.UserID) {
            const user = await userRepository.findOneBy({ UserID: String(req.body.UserID) });
            if (!user) {
                return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
            }
            story.User = user;
        }

        const saved = await storyRepository.save(story);
        return res.json(APIResponse.success(saved, 'Story güncellendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Story güncellenirken hata oluştu'));
    }
};

export const deleteStory = async (req: Request, res: Response) => {
    try {
        const story = await storyRepository.findOneBy({ StoryID: req.params.id });

        if (!story) {
            return res.status(404).json(APIResponse.warning('Story bulunamadı'));
        }

        await storyRepository.remove(story);
        return res.json(APIResponse.success(null, 'Story silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Story silinirken hata oluştu'));
    }
};
