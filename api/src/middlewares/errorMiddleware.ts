import { Request, Response, NextFunction } from 'express';
import { APIResponse } from '../types/apiModel';

export const errorMiddleware = (
    err: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    console.error(err);
    const response = APIResponse.error(
        err.message || 'Sunucu hatası oluştu',
        'Hata',
        process.env.NODE_ENV === 'development' ? err.stack : null
    );
    res.status(500).json(response);
};