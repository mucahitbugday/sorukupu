import express from 'express';
import dotenv from 'dotenv';
import healthRoute from './routes/healthRoute';
import userRoute from './routes/userRoute';
import authRoute from './routes/authRoute';
import taxonomyRoute from './routes/taxonomyRoute';
import questionRoute from './routes/questionRoute';
import groupRoute from './routes/groupRoute';
import libraryRoute from './routes/libraryRoute';
import { errorMiddleware } from './middlewares/errorMiddleware';

dotenv.config();

const app = express();
const API_VERSION = '/api/v1';

app.use(express.json());

app.use(`${API_VERSION}/health`, healthRoute);
app.use(`${API_VERSION}/users`, userRoute);
app.use(`${API_VERSION}/auth`, authRoute);
app.use(`${API_VERSION}/taxonomy`, taxonomyRoute);
app.use(`${API_VERSION}/questions`, questionRoute);
app.use(`${API_VERSION}/groups`, groupRoute);
app.use(`${API_VERSION}/library`, libraryRoute);

app.use(errorMiddleware);

export default app;