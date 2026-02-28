import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Sorukupu API',
            version: '1.0.0',
            description: 'Twitter benzeri soru-cevap platformu API dokümantasyonu',
            contact: {
                name: 'API Support',
            },
        },
        servers: [
            {
                url: 'http://localhost:3000/api/v1',
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                ApiResponse: {
                    type: 'object',
                    properties: {
                        status: {
                            type: 'boolean',
                            description: 'İşlem başarı durumu',
                        },
                        title: {
                            type: 'string',
                            enum: ['Başarılı', 'Hata', 'Uyarı', null],
                            description: 'Yanıt başlığı',
                        },
                        message: {
                            type: 'string',
                            description: 'İşlem mesajı',
                        },
                        type: {
                            type: 'string',
                            enum: ['success', 'error', 'warning', 'info', null],
                            description: 'Yanıt tipi',
                        },
                        data: {
                            description: 'Yanıt verisi',
                        },
                    },
                },
                User: {
                    type: 'object',
                    properties: {
                        UserID: {
                            type: 'string',
                            format: 'uuid',
                        },
                        MemberID: {
                            type: 'integer',
                        },
                        UserName: {
                            type: 'string',
                        },
                        Email: {
                            type: 'string',
                            format: 'email',
                        },
                        CreatedAt: {
                            type: 'string',
                            format: 'date-time',
                        },
                    },
                },
                Question: {
                    type: 'object',
                    properties: {
                        QuestionID: {
                            type: 'string',
                            format: 'uuid',
                        },
                        Content: {
                            type: 'string',
                        },
                        ImageUrl: {
                            type: 'string',
                            nullable: true,
                        },
                        CreatedAt: {
                            type: 'string',
                            format: 'date-time',
                        },
                        Author: {
                            $ref: '#/components/schemas/User',
                        },
                        Category: {
                            $ref: '#/components/schemas/Category',
                        },
                        ExamType: {
                            $ref: '#/components/schemas/ExamType',
                        },
                        CommentCount: {
                            type: 'integer',
                        },
                        LikeCount: {
                            type: 'integer',
                        },
                    },
                },
                Category: {
                    type: 'object',
                    properties: {
                        CategoryID: {
                            type: 'string',
                            format: 'uuid',
                        },
                        Name: {
                            type: 'string',
                        },
                    },
                },
                ExamType: {
                    type: 'object',
                    properties: {
                        ExamTypeID: {
                            type: 'string',
                            format: 'uuid',
                        },
                        Name: {
                            type: 'string',
                        },
                    },
                },
                Comment: {
                    type: 'object',
                    properties: {
                        CommentID: {
                            type: 'string',
                            format: 'uuid',
                        },
                        Content: {
                            type: 'string',
                        },
                        CreatedAt: {
                            type: 'string',
                            format: 'date-time',
                        },
                        User: {
                            $ref: '#/components/schemas/User',
                        },
                    },
                },
            },
        },
        tags: [
            {
                name: 'Health',
                description: 'Sistem sağlık kontrolleri',
            },
            {
                name: 'Auth',
                description: 'Kimlik doğrulama işlemleri',
            },
            {
                name: 'Users',
                description: 'Kullanıcı yönetimi',
            },
            {
                name: 'Questions',
                description: 'Soru işlemleri',
            },
            {
                name: 'Comments',
                description: 'Yorum işlemleri',
            },
            {
                name: 'Likes',
                description: 'Beğeni işlemleri',
            },
            {
                name: 'Taxonomy',
                description: 'Kategori, sınav tipi ve hashtag işlemleri',
            },
        ],
    },
    apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
