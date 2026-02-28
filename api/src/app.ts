import express from 'express';
import dotenv from 'dotenv';
import healthRoute from './routes/healthRoute';
import userRoute from './routes/userRoute';
import { errorMiddleware } from './middlewares/errorMiddleware';

dotenv.config();

const app = express();

app.use(express.json());

app.use('/', healthRoute);
app.use('/users', userRoute);

app.use(errorMiddleware);

export default app;