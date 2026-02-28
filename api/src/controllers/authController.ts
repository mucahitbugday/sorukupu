import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User';
import { APIResponse } from '../types/apiModel';

const userRepository = AppDataSource.getRepository(User);
const SALT_ROUNDS = 10;

const buildPublicUser = (user: User) => ({
    UserID: user.UserID,
    UserName: user.UserName,
    Email: user.Email,
    CreatedAt: user.CreatedAt,
});

const signToken = (user: User): string => {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error('JWT_SECRET tanımlı değil');
    }

    return jwt.sign(
        {
            userId: user.UserID,
            email: user.Email,
            userName: user.UserName,
        },
        secret,
        { expiresIn: '7d' }
    );
};

export const register = async (req: Request, res: Response) => {
    try {
        const { UserName, Email, Password } = req.body;

        if (!UserName || !Email || !Password) {
            const response = APIResponse.warning(
                'UserName, Email ve Password alanları zorunludur'
            );
            return res.status(400).json(response);
        }

        const normalizedEmail = String(Email).toLowerCase().trim();
        const normalizedUserName = String(UserName).trim();

        const existingUser = await userRepository.findOne({
            where: [{ Email: normalizedEmail }, { UserName: normalizedUserName }],
        });

        if (existingUser) {
            const response = APIResponse.error(
                'Bu kullanıcı adı veya email zaten kullanımda'
            );
            return res.status(409).json(response);
        }

        const passwordHash = await bcrypt.hash(String(Password), SALT_ROUNDS);

        const createdUser = userRepository.create({
            UserName: normalizedUserName,
            Email: normalizedEmail,
            PasswordHash: passwordHash,
        });

        const savedUser = await userRepository.save(createdUser);
        const token = signToken(savedUser);

        const response = APIResponse.success(
            {
                token,
                user: buildPublicUser(savedUser),
            },
            'Kayıt başarılı'
        );

        return res.status(201).json(response);
    } catch (error) {
        const response = APIResponse.error('Kayıt sırasında hata oluştu', 'Hata', error);
        return res.status(500).json(response);
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { Email, UserName, Password } = req.body;

        if ((!Email && !UserName) || !Password) {
            const response = APIResponse.warning(
                'Login için Email veya UserName ve Password zorunludur'
            );
            return res.status(400).json(response);
        }

        const normalizedEmail = Email ? String(Email).toLowerCase().trim() : undefined;
        const normalizedUserName = UserName ? String(UserName).trim() : undefined;

        const user = await userRepository.findOne({
            where: [
                ...(normalizedEmail ? [{ Email: normalizedEmail }] : []),
                ...(normalizedUserName ? [{ UserName: normalizedUserName }] : []),
            ],
        });

        if (!user) {
            const response = APIResponse.error('Geçersiz kullanıcı bilgileri');
            return res.status(401).json(response);
        }

        const isPasswordValid = await bcrypt.compare(String(Password), user.PasswordHash);

        if (!isPasswordValid) {
            const response = APIResponse.error('Geçersiz kullanıcı bilgileri');
            return res.status(401).json(response);
        }

        const token = signToken(user);

        const response = APIResponse.success(
            {
                token,
                user: buildPublicUser(user),
            },
            'Giriş başarılı'
        );

        return res.json(response);
    } catch (error) {
        const response = APIResponse.error('Giriş sırasında hata oluştu', 'Hata', error);
        return res.status(500).json(response);
    }
};
