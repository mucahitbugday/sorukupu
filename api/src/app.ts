import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import healthRoute from './routes/healthRoute';
import userRoute from './routes/userRoute';
import authRoute from './routes/authRoute';
import taxonomyRoute from './routes/taxonomyRoute';
import questionRoute from './routes/questionRoute';
import groupRoute from './routes/groupRoute';
import libraryRoute from './routes/libraryRoute';
import commentRoute from './routes/commentRoute';
import likeRoute from './routes/likeRoute';
import storyRoute from './routes/storyRoute';
import notificationRoute from './routes/notificationRoute';
import { errorMiddleware } from './middlewares/errorMiddleware';

dotenv.config();

const app = express();
const API_VERSION = '/api/v1';

app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
	customCss: '.swagger-ui .topbar { display: none }',
	customSiteTitle: 'Sorukupu API Docs',
}));

app.use(`${API_VERSION}/health`, healthRoute);
app.use(`${API_VERSION}/users`, userRoute);
app.use(`${API_VERSION}/auth`, authRoute);
app.use(`${API_VERSION}/taxonomy`, taxonomyRoute);
app.use(`${API_VERSION}/questions`, questionRoute);
app.use(`${API_VERSION}/groups`, groupRoute);
app.use(`${API_VERSION}/library`, libraryRoute);
app.use(`${API_VERSION}/comments`, commentRoute);
app.use(`${API_VERSION}/post-likes`, likeRoute);
app.use(`${API_VERSION}/stories`, storyRoute);
app.use(`${API_VERSION}/notifications`, notificationRoute);

app.use(errorMiddleware);

export default app;