import { Request, Response } from 'express';
import { pool } from '../config/db';
import { APIResponse } from '../types/apiModel';

export const healthCheck = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT NOW()');
    const response = APIResponse.success({ status: 'OK', dbTime: result.rows[0] }, 'Sistem sağlıklı çalışıyor');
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