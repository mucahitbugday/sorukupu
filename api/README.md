# Sorukupu API - Express + TypeORM + PostgreSQL

Backend API servisi. TypeScript, Express.js, TypeORM ve PostgreSQL kullanılarak geliştirilmiştir.

## 🚀 Teknolojiler

- **Express.js 4.19** - Web framework
- **TypeORM** - ORM (Object-Relational Mapping)
- **PostgreSQL** - İlişkisel veritabanı
- **TypeScript 5.4** - Tip güvenliği
- **Node.js** - Runtime
- **Swagger/OpenAPI** - API dokümantasyonu

## 📦 Kurulum

```bash
cd api
npm install
```

## ⚙️ Yapılandırma

`.env` dosyası oluşturun (`.env.example` dosyasını kopyalayabilirsiniz):

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=super-secret-key-change-me

# PostgreSQL Bağlantı Bilgileri
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=sorukupu
```

## 🗄️ Veritabanı

### PostgreSQL Kurulumu

1. PostgreSQL'i indirin ve kurun: [PostgreSQL Download](https://www.postgresql.org/download/)
2. Veritabanı oluşturun:

```sql
CREATE DATABASE sorukupu;
```

### Tablo Yapısı

TypeORM `synchronize: true` ile otomatik olarak tabloları oluşturur.

**Users Tablosu:**
```sql
CREATE TABLE "Users" (
    "UserID" SERIAL,
    "MemberID" SERIAL,
    "UserName" VARCHAR(255) NOT NULL UNIQUE,
    "Email" VARCHAR(255) NOT NULL UNIQUE,
    "PasswordHash" VARCHAR(255) NOT NULL,
    "CreatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY("UserID", "MemberID")
);
```

## 🏃 Çalıştırma

### Development Modu

```bash
npm run dev
```

Server otomatik olarak `http://localhost:3000` (veya müsait bir port) üzerinde çalışacaktır.

### Production Modu

```bash
npm run build
npm start
```

## 📚 API Dokümantasyonu

API dokümantasyonuna Swagger UI üzerinden erişebilirsiniz:

**Swagger UI:** [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

Swagger arayüzü üzerinden:
- Tüm endpoint'leri görüntüleyebilir
- Request/response şemalarını inceleyebilir
- Doğrudan API istekleri test edebilirsiniz

### Swagger Özellikleri

- ✅ Otomatik OpenAPI 3.0 dokümantasyonu
- ✅ Tüm endpoint'ler kategorilendirilmiş
- ✅ Request/Response şemaları tanımlı
- ✅ Try it out özelliği ile canlı test
- ✅ JWT authentication desteği

## 📡 API Endpoint'leri

### Health Check

#### `GET /api/v1/health`
Sistem sağlık kontrolü ve veritabanı bağlantı durumu.

**Response:**
```json
{
  "status": true,
  "title": "Başarılı",
  "message": "Sistem sağlıklı çalışıyor",
  "type": "success",
  "data": {
    "status": "OK",
    "database": "Connected",
    "orm": "TypeORM"
  }
}
```

---

### Users Endpoint'leri

#### `GET /api/v1/users`
Tüm kullanıcıları listeler.

**Response:**
```json
{
  "status": true,
  "title": "Başarılı",
  "message": "Kullanıcılar başarıyla getirildi",
  "type": "success",
  "data": [
    {
      "UserID": 1,
      "MemberID": 1,
      "UserName": "johndoe",
      "Email": "john@example.com",
      "PasswordHash": "hashed_password",
      "CreatedAt": "2026-02-28T10:00:00.000Z"
    }
  ]
}
```

#### `GET /api/v1/users/:id`
Belirli bir kullanıcıyı getirir.

**Parametreler:**
- `id` (number) - Kullanıcı ID'si

**Response (Başarılı):**
```json
{
  "status": true,
  "title": "Başarılı",
  "message": "Kullanıcı başarıyla getirildi",
  "type": "success",
  "data": {
    "UserID": 1,
    "MemberID": 1,
    "UserName": "johndoe",
    "Email": "john@example.com",
    "PasswordHash": "hashed_password",
    "CreatedAt": "2026-02-28T10:00:00.000Z"
  }
}
```

**Response (Bulunamadı):**
```json
{
  "status": false,
  "title": "Uyarı",
  "message": "Kullanıcı bulunamadı",
  "type": "warning",
  "data": null
}
```

#### `POST /api/v1/users`
Yeni kullanıcı oluşturur.

**Request Body:**
```json
{
  "UserName": "johndoe",
  "Email": "john@example.com",
  "Password": "your_password"
}
```

**Response (Başarılı):**
```json
{
  "status": true,
  "title": "Başarılı",
  "message": "Kullanıcı başarıyla oluşturuldu",
  "type": "success",
  "data": {
    "UserID": 1,
    "MemberID": 1,
    "UserName": "johndoe",
    "Email": "john@example.com",
    "PasswordHash": "hashed_password",
    "CreatedAt": "2026-02-28T10:00:00.000Z"
  }
}
```

**Response (Hata - Duplicate):**
```json
{
  "status": false,
  "title": "Hata",
  "message": "Bu kullanıcı adı veya email zaten kullanımda",
  "type": "error",
  "data": null
}
```

#### `PUT /api/v1/users/:id`
Kullanıcı bilgilerini günceller.

**Parametreler:**
- `id` (number) - Kullanıcı ID'si

**Request Body:**
```json
{
  "UserName": "janedoe",
  "Email": "jane@example.com"
}
```

**Response:**
```json
{
  "status": true,
  "title": "Başarılı",
  "message": "Kullanıcı başarıyla güncellendi",
  "type": "success",
  "data": {
    "UserID": 1,
    "MemberID": 1,
    "UserName": "janedoe",
    "Email": "jane@example.com",
    "PasswordHash": "hashed_password",
    "CreatedAt": "2026-02-28T10:00:00.000Z"
  }
}
```

#### `DELETE /api/v1/users/:id`
Kullanıcıyı siler.

**Parametreler:**
- `id` (number) - Kullanıcı ID'si

**Response:**
```json
{
  "status": true,
  "title": "Başarılı",
  "message": "Kullanıcı başarıyla silindi",
  "type": "success",
  "data": null
}
```

---

### Auth Endpoint'leri

#### `POST /api/v1/auth/register`
Yeni kullanıcı kaydı oluşturur ve JWT token döner.

**Request Body:**
```json
{
  "UserName": "johndoe",
  "Email": "john@example.com",
  "Password": "your_password"
}
```

**Response:**
```json
{
  "status": true,
  "title": "Başarılı",
  "message": "Kayıt başarılı",
  "type": "success",
  "data": {
    "token": "jwt_token",
    "user": {
      "UserID": 1,
      "MemberID": 1,
      "UserName": "johndoe",
      "Email": "john@example.com",
      "CreatedAt": "2026-02-28T10:00:00.000Z"
    }
  }
}
```

#### `POST /api/v1/auth/login`
Email veya UserName ile giriş yapar ve JWT token döner.

**Request Body (Email ile):**
```json
{
  "Email": "john@example.com",
  "Password": "your_password"
}
```

**Request Body (UserName ile):**
```json
{
  "UserName": "johndoe",
  "Password": "your_password"
}
```

**Response:**
```json
{
  "status": true,
  "title": "Başarılı",
  "message": "Giriş başarılı",
  "type": "success",
  "data": {
    "token": "jwt_token",
    "user": {
      "UserID": 1,
      "MemberID": 1,
      "UserName": "johndoe",
      "Email": "john@example.com",
      "CreatedAt": "2026-02-28T10:00:00.000Z"
    }
  }
}
```

---

## 📋 API Response Formatı

Tüm endpoint'ler standart `APIResponse` formatını kullanır:

```typescript
interface APIResponse {
  status: boolean;          // İşlem durumu (true/false)
  title?: string;           // 'Başarılı' | 'Hata' | 'Uyarı' | null
  message?: string;         // Kullanıcıya gösterilecek mesaj
  type?: string;            // 'success' | 'error' | 'warning' | 'info'
  data?: any;               // Dönen veri
}
```

### Response Tipleri

- **Success** (`status: true, type: 'success'`) - İşlem başarılı
- **Error** (`status: false, type: 'error'`) - Bir hata oluştu
- **Warning** (`status: false, type: 'warning'`) - Uyarı (örn: kayıt bulunamadı)
- **Info** (`status: true, type: 'info'`) - Bilgilendirme mesajı

---

## 🏗️ Proje Yapısı

```
api/
├── src/
│   ├── config/
│   │   ├── db.ts                 # PostgreSQL pool (legacy)
│   │   └── data-source.ts        # TypeORM yapılandırması
│   ├── controllers/
│   │   ├── healthController.ts   # Health check
│   │   └── userController.ts     # User CRUD işlemleri
│   ├── entities/
│   │   └── User.ts               # User entity
│   ├── middlewares/
│   │   └── errorMiddleware.ts    # Global error handler
│   ├── routes/
│   │   ├── healthRoute.ts        # Health routes
│   │   └── userRoute.ts          # User routes
│   ├── types/
│   │   ├── apiModel.ts           # API response modelleri
│   │   └── index.d.ts            # Tip tanımları
│   ├── app.ts                    # Express app yapılandırması
│   └── server.ts                 # Server başlatma
├── .env                          # Environment değişkenleri
├── .env.example                  # Environment örneği
├── package.json
├── tsconfig.json                 # TypeScript yapılandırması
└── README.md                     # Bu dosya
```

---

## 🔧 Geliştirme

### Yeni Entity Ekleme

1. `src/entities/` klasöründe yeni entity oluşturun:

```typescript
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('TableName')
export class EntityName {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;
}
```

2. `data-source.ts` dosyasına entity'yi ekleyin:

```typescript
entities: [User, EntityName],
```

### Yeni Controller Ekleme

1. `src/controllers/` klasöründe controller oluşturun
2. `src/routes/` klasöründe route oluşturun
3. `app.ts` dosyasına route'u ekleyin:

```typescript
import newRoute from './routes/newRoute';
app.use('/endpoint', newRoute);
```

---

## 🔐 Güvenlik Notları

### Şifre Hashleme

Şu anda `PasswordHash` alanına direkt string gönderiliyor. **Production'da mutlaka bcrypt kullanılmalı:**

```bash
npm install bcrypt
npm install -D @types/bcrypt
```

```typescript
import bcrypt from 'bcrypt';

// Şifre hashleme
const hashedPassword = await bcrypt.hash(password, 10);

// Şifre doğrulama
const isValid = await bcrypt.compare(password, hashedPassword);
```

### JWT Authentication (Önerilir)

```bash
npm install jsonwebtoken
npm install -D @types/jsonwebtoken
```

---

## 🚨 Production Notları

### Synchronize'ı Kapatın

`data-source.ts` dosyasında:

```typescript
synchronize: false, // Production'da false olmalı!
```

### Migration Kullanın

```bash
# Migration oluştur
npm run typeorm migration:create src/migrations/MigrationName

# Migration çalıştır
npm run typeorm migration:run

# Migration geri al
npm run typeorm migration:revert
```

### Environment Variables

Production'da hassas bilgileri environment variables olarak kullanın.

---

## 🐛 Sorun Giderme

### Port Kullanımda Hatası

Server otomatik olarak müsait bir port bulur (3000, 3001, 3002...).

### PostgreSQL Bağlantı Hatası

1. PostgreSQL servisinin çalıştığından emin olun
2. `.env` dosyasındaki bağlantı bilgilerini kontrol edin
3. Veritabanının oluşturulduğundan emin olun

### Deprecation Warning (Çözüldü ✅)

Connection pool yapılandırması eklendi:

```typescript
extra: {
    max: 10,
    connectionTimeoutMillis: 5000,
}
```

---

## 📚 Kaynaklar

- [TypeORM Documentation](https://typeorm.io/)
- [Express.js Guide](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📞 Destek

Sorularınız için proje ekibiyle iletişime geçin.
