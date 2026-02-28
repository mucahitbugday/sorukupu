import express from 'express';
import dotenv from 'dotenv';
import healthRoute from './routes/healthRoute';
import { errorMiddleware } from './middlewares/errorMiddleware';

dotenv.config();

const app = express();

app.use(express.json());

app.use('/', healthRoute);

app.use(errorMiddleware);

export default app;