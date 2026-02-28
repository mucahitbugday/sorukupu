import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';
import { Group, User, Question } from '../entities';

const groupRepository = AppDataSource.getRepository(Group);
const userRepository = AppDataSource.getRepository(User);
const questionRepository = AppDataSource.getRepository(Question);

const mapGroup = (group: Group) => ({
    GroupID: group.GroupID,
    Name: group.Name,
    CreatedAt: group.CreatedAt,
    MemberCount: group.Members?.length ?? 0,
    QuestionCount: group.Questions?.length ?? 0,
});

export const createGroup = async (req: Request, res: Response) => {
    try {
        const { Name } = req.body;

        if (!Name) {
            return res.status(400).json(APIResponse.warning('Name alanı zorunludur'));
        }

        const group = groupRepository.create({ Name: String(Name).trim() });
        const saved = await groupRepository.save(group);

        return res.status(201).json(APIResponse.success(saved, 'Grup oluşturuldu'));
    } catch {
        return res.status(500).json(APIResponse.error('Grup oluşturulurken hata oluştu'));
    }
};

export const getGroups = async (_req: Request, res: Response) => {
    try {
        const groups = await groupRepository.find({ relations: ['Members', 'Questions'], order: { CreatedAt: 'DESC' } });
        return res.json(APIResponse.success(groups.map(mapGroup), 'Gruplar getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Gruplar alınırken hata oluştu'));
    }
};

export const getGroupById = async (req: Request, res: Response) => {
    try {
        const group = await groupRepository.findOne({
            where: { GroupID: req.params.id },
            relations: ['Members', 'Questions'],
        });

        if (!group) {
            return res.status(404).json(APIResponse.warning('Grup bulunamadı'));
        }

        return res.json(APIResponse.success(mapGroup(group), 'Grup getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Grup alınırken hata oluştu'));
    }
};

export const updateGroup = async (req: Request, res: Response) => {
    try {
        const group = await groupRepository.findOneBy({ GroupID: req.params.id });

        if (!group) {
            return res.status(404).json(APIResponse.warning('Grup bulunamadı'));
        }

        if (req.body.Name) {
            group.Name = String(req.body.Name).trim();
        }

        await groupRepository.save(group);
        return res.json(APIResponse.success(group, 'Grup güncellendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Grup güncellenirken hata oluştu'));
    }
};

export const deleteGroup = async (req: Request, res: Response) => {
    try {
        const group = await groupRepository.findOneBy({ GroupID: req.params.id });

        if (!group) {
            return res.status(404).json(APIResponse.warning('Grup bulunamadı'));
        }

        await groupRepository.remove(group);
        return res.json(APIResponse.success(null, 'Grup silindi'));
    } catch {
        return res.status(500).json(APIResponse.error('Grup silinirken hata oluştu'));
    }
};

export const addMemberToGroup = async (req: Request, res: Response) => {
    try {
        const { groupId, userId } = req.params;
        const group = await groupRepository.findOne({ where: { GroupID: groupId }, relations: ['Members'] });

        if (!group) {
            return res.status(404).json(APIResponse.warning('Grup bulunamadı'));
        }

        const user = await userRepository.findOneBy({ UserID: userId });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        if (group.Members.some(member => member.UserID === user.UserID)) {
            return res.status(409).json(APIResponse.warning('Kullanıcı zaten grupta'));
        }

        group.Members.push(user);
        await groupRepository.save(group);

        return res.json(APIResponse.success(null, 'Kullanıcı gruba eklendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kullanıcı gruba eklenirken hata oluştu'));
    }
};

export const addQuestionToGroup = async (req: Request, res: Response) => {
    try {
        const { groupId, questionId } = req.params;
        const group = await groupRepository.findOne({ where: { GroupID: groupId }, relations: ['Questions'] });

        if (!group) {
            return res.status(404).json(APIResponse.warning('Grup bulunamadı'));
        }

        const question = await questionRepository.findOneBy({ QuestionID: questionId });

        if (!question) {
            return res.status(404).json(APIResponse.warning('Soru bulunamadı'));
        }

        if (group.Questions.some(item => item.QuestionID === question.QuestionID)) {
            return res.status(409).json(APIResponse.warning('Soru zaten grupta'));
        }

        group.Questions.push(question);
        await groupRepository.save(group);

        return res.json(APIResponse.success(null, 'Soru gruba eklendi'));
    } catch {
        return res.status(500).json(APIResponse.error('Soru gruba eklenirken hata oluştu'));
    }
};

export const getGroupQuestions = async (req: Request, res: Response) => {
    try {
        const { groupId } = req.params;
        const group = await groupRepository.findOne({
            where: { GroupID: groupId },
            relations: ['Questions', 'Questions.Author', 'Questions.Category', 'Questions.ExamType', 'Questions.Hashtags'],
        });

        if (!group) {
            return res.status(404).json(APIResponse.warning('Grup bulunamadı'));
        }

        return res.json(APIResponse.success(group.Questions, 'Grup soruları getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Grup soruları alınırken hata oluştu'));
    }
};

export const getGroupMembers = async (req: Request, res: Response) => {
    try {
        const group = await groupRepository.findOne({
            where: { GroupID: req.params.groupId },
            relations: ['Members'],
        });

        if (!group) {
            return res.status(404).json(APIResponse.warning('Grup bulunamadı'));
        }

        return res.json(APIResponse.success(group.Members, 'Grup üyeleri getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Grup üyeleri alınırken hata oluştu'));
    }
};
