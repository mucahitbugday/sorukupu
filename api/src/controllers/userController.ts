import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { AppDataSource } from '../config/data-source';
import { User } from '../entities';
import { APIResponse } from '../types/apiModel';

const userRepository = AppDataSource.getRepository(User);
const SALT_ROUNDS = 10;

const mapPublicUser = (user: User) => ({
    UserID: user.UserID,
    UserName: user.UserName,
    Email: user.Email,
    CreatedAt: user.CreatedAt,
});

export const getAllUsers = async (_req: Request, res: Response) => {
    try {
        const users = await userRepository.find();
        const response = APIResponse.success(
            users.map(mapPublicUser),
            'Kullanıcılar başarıyla getirildi'
        );
        res.json(response);
    } catch (error) {
        const response = APIResponse.error(
            'Kullanıcılar getirilirken hata oluştu'
        );
        res.status(500).json(response);
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await userRepository.findOneBy({ UserID: id });

        if (!user) {
            const response = APIResponse.warning('Kullanıcı bulunamadı');
            return res.status(404).json(response);
        }

        const response = APIResponse.success(
            mapPublicUser(user),
            'Kullanıcı başarıyla getirildi'
        );
        res.json(response);
    } catch (error) {
        const response = APIResponse.error(
            'Kullanıcı getirilirken hata oluştu'
        );
        res.status(500).json(response);
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const { UserName, Email, Password, PasswordHash } = req.body;

        if (!UserName || !Email || (!Password && !PasswordHash)) {
            const response = APIResponse.warning(
                'UserName, Email ve Password alanları zorunludur'
            );
            return res.status(400).json(response);
        }

        const normalizedUserName = String(UserName).trim();
        const normalizedEmail = String(Email).toLowerCase().trim();

        const finalPasswordHash = PasswordHash
            ? String(PasswordHash)
            : await bcrypt.hash(String(Password), SALT_ROUNDS);

        const user = userRepository.create({
            UserName: normalizedUserName,
            Email: normalizedEmail,
            PasswordHash: finalPasswordHash
        });

        await userRepository.save(user);

        const response = APIResponse.success(
            mapPublicUser(user),
            'Kullanıcı başarıyla oluşturuldu'
        );
        res.status(201).json(response);
    } catch (error: any) {
        if (error.code === '23505') { // PostgreSQL unique constraint violation
            const response = APIResponse.error(
                'Bu kullanıcı adı veya email zaten kullanımda',
                'Hata'
            );
            return res.status(400).json(response);
        }

        const response = APIResponse.error(
            'Kullanıcı oluşturulurken hata oluştu'
        );
        res.status(500).json(response);
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { UserName, Email } = req.body;

        const user = await userRepository.findOneBy({ UserID: id });

        if (!user) {
            const response = APIResponse.warning('Kullanıcı bulunamadı');
            return res.status(404).json(response);
        }

        if (UserName) user.UserName = UserName;
        if (Email) user.Email = Email;

        await userRepository.save(user);

        const response = APIResponse.success(
            mapPublicUser(user),
            'Kullanıcı başarıyla güncellendi'
        );
        res.json(response);
    } catch (error: any) {
        if (error.code === '23505') {
            const response = APIResponse.error(
                'Bu kullanıcı adı veya email zaten kullanımda',
                'Hata'
            );
            return res.status(400).json(response);
        }

        const response = APIResponse.error(
            'Kullanıcı güncellenirken hata oluştu'
        );
        res.status(500).json(response);
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const user = await userRepository.findOneBy({ UserID: id });

        if (!user) {
            const response = APIResponse.warning('Kullanıcı bulunamadı');
            return res.status(404).json(response);
        }

        await userRepository.remove(user);

        const response = APIResponse.success(null, 'Kullanıcı başarıyla silindi');
        res.json(response);
    } catch (error) {
        const response = APIResponse.error(
            'Kullanıcı silinirken hata oluştu'
        );
        res.status(500).json(response);
    }
};

export const getUserQuestions = async (req: Request, res: Response) => {
    try {
        const user = await userRepository.findOne({
            where: { UserID: req.params.id },
            relations: ['Questions', 'Questions.Category', 'Questions.ExamType', 'Questions.Hashtags'],
        });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        return res.json(APIResponse.success(user.Questions, 'Kullanıcının soruları getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kullanıcı soruları alınırken hata oluştu'));
    }
};

export const getUserComments = async (req: Request, res: Response) => {
    try {
        const user = await userRepository.findOne({
            where: { UserID: req.params.id },
            relations: ['Comments', 'Comments.Question'],
        });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        return res.json(APIResponse.success(user.Comments, 'Kullanıcının yorumları getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kullanıcı yorumları alınırken hata oluştu'));
    }
};

export const getUserLibrary = async (req: Request, res: Response) => {
    try {
        const user = await userRepository.findOne({
            where: { UserID: req.params.id },
            relations: ['Library', 'Library.Author', 'Library.Category', 'Library.ExamType', 'Library.Hashtags'],
        });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        return res.json(APIResponse.success(user.Library, 'Kullanıcı kitaplığı getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kullanıcı kitaplığı alınırken hata oluştu'));
    }
};

export const getUserGroups = async (req: Request, res: Response) => {
    try {
        const user = await userRepository.findOne({
            where: { UserID: req.params.id },
            relations: ['Groups', 'Groups.Members', 'Groups.Questions'],
        });

        if (!user) {
            return res.status(404).json(APIResponse.warning('Kullanıcı bulunamadı'));
        }

        return res.json(APIResponse.success(user.Groups, 'Kullanıcının grupları getirildi'));
    } catch {
        return res.status(500).json(APIResponse.error('Kullanıcı grupları alınırken hata oluştu'));
    }
};
