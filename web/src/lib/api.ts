import axios from 'axios';

export type ApiResponse<T> = {
    status: boolean;
    title?: string;
    message?: string;
    type?: 'success' | 'error' | 'warning' | 'info';
    data: T;
};

export type UserSummary = {
    UserID: string;
    UserName: string;
    Email: string;
};

export type Category = {
    CategoryID: string;
    Name: string;
};

export type ExamType = {
    ExamTypeID: string;
    Name: string;
};

export type QuestionItem = {
    QuestionID: string;
    Content: string;
    ImageUrl?: string | null;
    CreatedAt: string;
    Author: UserSummary | null;
    Category?: Category | null;
    ExamType?: ExamType | null;
    CommentCount?: number;
    LikeCount?: number;
};

export type CommentItem = {
    CommentID: string;
    Content: string;
    CreatedAt: string;
    User: {
        UserID: string;
        UserName: string;
    } | null;
};

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const resolveImageUrl = (imageUrl: string | null | undefined): string | null => {
    if (!imageUrl) {
        return null;
    }

    if (imageUrl.startsWith('http')) {
        return imageUrl;
    }

    const origin = process.env.NEXT_PUBLIC_API_ORIGIN || 'http://localhost:3000';
    return `${origin}${imageUrl}`;
};

export const fetchQuestions = async (): Promise<QuestionItem[]> => {
    const response = await api.get<ApiResponse<QuestionItem[]>>('/questions');
    return response.data.data ?? [];
};

export const fetchCategories = async (): Promise<Category[]> => {
    const response = await api.get<ApiResponse<Category[]>>('/taxonomy/categories');
    return response.data.data ?? [];
};

export const fetchExamTypes = async (): Promise<ExamType[]> => {
    const response = await api.get<ApiResponse<ExamType[]>>('/taxonomy/exam-types');
    return response.data.data ?? [];
};

export const createQuestion = async (payload: {
    Content: string;
    AuthorID: string;
    CategoryID: string;
    ExamTypeID: string;
    imageFile?: File | null;
}): Promise<QuestionItem> => {
    const formData = new FormData();
    formData.append('Content', payload.Content);
    formData.append('AuthorID', payload.AuthorID);
    formData.append('CategoryID', payload.CategoryID);
    formData.append('ExamTypeID', payload.ExamTypeID);

    if (payload.imageFile) {
        formData.append('Image', payload.imageFile);
    }

    const response = await api.post<ApiResponse<QuestionItem>>('/questions', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data.data;
};

export const fetchCommentsByQuestion = async (questionId: string): Promise<CommentItem[]> => {
    const response = await api.get<ApiResponse<CommentItem[]>>(`/questions/${questionId}/comments`);
    return response.data.data ?? [];
};

export const createComment = async (questionId: string, payload: { UserID: string; Content: string }): Promise<CommentItem> => {
    const response = await api.post<ApiResponse<CommentItem>>(`/questions/${questionId}/comments`, payload);
    return response.data.data;
};

export const toggleLike = async (questionId: string, payload: { UserID: string }): Promise<{ liked: boolean }> => {
    const response = await api.post<ApiResponse<{ liked: boolean }>>(`/questions/${questionId}/likes/toggle`, payload);
    return response.data.data;
};
