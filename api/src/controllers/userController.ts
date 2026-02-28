import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User';
import { APIResponse } from '../types/apiModel';

const userRepository = AppDataSource.getRepository(User);

export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const users = await userRepository.find();
    const response = APIResponse.success(users, 'Kullanıcılar başarıyla getirildi');
    res.json(response);
  } catch (error) {
    const response = APIResponse.error(
      'Kullanıcılar getirilirken hata oluştu',
      'Hata',
      error
    );
    res.status(500).json(response);
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await userRepository.findOneBy({ UserID: parseInt(id) });
    
    if (!user) {
      const response = APIResponse.warning('Kullanıcı bulunamadı');
      return res.status(404).json(response);
    }

    const response = APIResponse.success(user, 'Kullanıcı başarıyla getirildi');
    res.json(response);
  } catch (error) {
    const response = APIResponse.error(
      'Kullanıcı getirilirken hata oluştu',
      'Hata',
      error
    );
    res.status(500).json(response);
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { UserName, Email, PasswordHash } = req.body;
    
    const user = userRepository.create({
      UserName,
      Email,
      PasswordHash
    });

    await userRepository.save(user);

    const response = APIResponse.success(user, 'Kullanıcı başarıyla oluşturuldu');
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
      'Kullanıcı oluşturulurken hata oluştu',
      'Hata',
      error
    );
    res.status(500).json(response);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { UserName, Email } = req.body;

    const user = await userRepository.findOneBy({ UserID: parseInt(id) });
    
    if (!user) {
      const response = APIResponse.warning('Kullanıcı bulunamadı');
      return res.status(404).json(response);
    }

    if (UserName) user.UserName = UserName;
    if (Email) user.Email = Email;

    await userRepository.save(user);

    const response = APIResponse.success(user, 'Kullanıcı başarıyla güncellendi');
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
      'Kullanıcı güncellenirken hata oluştu',
      'Hata',
      error
    );
    res.status(500).json(response);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const user = await userRepository.findOneBy({ UserID: parseInt(id) });
    
    if (!user) {
      const response = APIResponse.warning('Kullanıcı bulunamadı');
      return res.status(404).json(response);
    }

    await userRepository.remove(user);

    const response = APIResponse.success(null, 'Kullanıcı başarıyla silindi');
    res.json(response);
  } catch (error) {
    const response = APIResponse.error(
      'Kullanıcı silinirken hata oluştu',
      'Hata',
      error
    );
    res.status(500).json(response);
  }
};
