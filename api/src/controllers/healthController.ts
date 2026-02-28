import { Request, Response } from 'express';
import { pool } from '../config/db';

export const healthCheck = async (_req: Request, res: Response) => {
  const result = await pool.query('SELECT NOW()');
  res.json({
    status: 'OK',
    dbTime: result.rows[0]
  });
};