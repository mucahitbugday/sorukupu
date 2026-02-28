import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import {
    User,
    Category,
    ExamType,
    Hashtag,
    Question,
    Comment,
    PostLike,
    Group,
    Story,
    Notification,
} from '../entities';

dotenv.config();

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true, // Development için true, production'da false olmalı
    logging: process.env.NODE_ENV === 'development',
    entities: [
        User,
        Category,
        ExamType,
        Hashtag,
        Question,
        Comment,
        PostLike,
        Group,
        Story,
        Notification,
    ],
    migrations: [],
    subscribers: [],
    extra: {
        max: 10, // Connection pool'da maksimum bağlantı sayısı
        connectionTimeoutMillis: 5000,
    },
});
