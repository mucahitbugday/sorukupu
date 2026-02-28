import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { APIResponse } from '../types/apiModel';

export const healthCheck = async (_req: Request, res: Response) => {
  try {
    await AppDataSource.query('SELECT NOW()');
    const response = APIResponse.success(
      { status: 'OK', database: 'Connected', orm: 'TypeORM' }, 
      'Sistem sağlıklı çalışıyor'
    );
    res.json(response);
  } catch (error) {
    const response = APIResponse.error(
      'Veritabanı bağlantısı kurulamadı',
      'Hata',
      error
    );
    res.status(500).json(response);
  }
};