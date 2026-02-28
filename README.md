# Sorukupu - Soru Cevap Platformu

Modern bir soru-cevap platformu. React Native (mobil), Next.js (web) ve Express.js + TypeORM (API) kullanılarak geliştirilmiştir.

## 📦 Proje Yapısı

```
sorukupu/
├── api/          # Backend API (Express + TypeORM + PostgreSQL)
├── mobile/       # React Native Mobil Uygulama
└── web/          # Next.js Web Uygulaması
```

---

## 🚀 API (Backend)

### Teknolojiler
- **Express.js** - Web framework
- **TypeORM** - ORM
- **PostgreSQL** - Veritabanı
- **TypeScript** - Tip güvenliği

### Kurulum

```bash
cd api
npm install
```

### Yapılandırma

`.env` dosyası oluşturun:

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=super-secret-key-change-me

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=sorukupu
```

### Çalıştırma

```bash
# Development mod
npm run dev

# Production build
npm run build
npm start
```

### API Endpoint'leri

#### Health Check
- `GET /api/v1/health` - Sistem durumu kontrolü

#### Users
- `GET /api/v1/users` - Tüm kullanıcıları listele
- `GET /api/v1/users/:id` - Kullanıcı detayı
- `POST /api/v1/users` - Yeni kullanıcı oluştur
- `PUT /api/v1/users/:id` - Kullanıcı güncelle
- `DELETE /api/v1/users/:id` - Kullanıcı sil

#### Auth
- `POST /api/v1/auth/register` - Yeni hesap oluştur
- `POST /api/v1/auth/login` - Giriş yap

### API Response Formatı

Tüm endpoint'ler standart format kullanır:

```json
{
  "status": true,
  "title": "Başarılı",
  "message": "İşlem başarıyla tamamlandı",
  "type": "success",
  "data": {...}
}
```

**Hata durumunda:**
```json
{
  "status": false,
  "title": "Hata",
  "message": "Hata mesajı",
  "type": "error",
  "data": null
}
```

### Veritabanı

TypeORM kullanılarak otomatik tablo oluşturma:

**Users Tablosu:**
```sql
CREATE TABLE Users (
    UserID SERIAL,
    MemberID SERIAL,
    UserName VARCHAR(255) NOT NULL UNIQUE,
    Email VARCHAR(255) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(UserID, MemberID)
);
```

---

## 📱 Mobile (React Native)

### Teknolojiler
- **React Native** - Mobil framework
- **TypeScript** - Tip güvenliği

### Kurulum

```bash
cd mobile
npm install
```

### iOS Çalıştırma

```bash
cd ios
pod install
cd ..
npm run ios
```

### Android Çalıştırma

```bash
npm run android
```

---

## 🌐 Web (Next.js)

### Teknolojiler
- **Next.js 15** - React framework
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Styling

### Kurulum

```bash
cd web
npm install
```

### Çalıştırma

```bash
# Development mod
npm run dev

# Production build
npm run build
npm start
```

Web uygulaması `http://localhost:3000` adresinde çalışacaktır.

---

## 🛠️ Development Workflow

### Tüm Servisleri Başlatma

**Terminal 1 - API:**
```bash
cd api
npm run dev
```

**Terminal 2 - Web:**
```bash
cd web
npm run dev
```

**Terminal 3 - Mobile:**
```bash
cd mobile
npm run android
# veya
npm run ios
```

---

## 📝 Geliştirme Notları

### API Geliştirme
- TypeORM `synchronize: true` development için kullanılır
- Production'da `synchronize: false` yapın ve migration kullanın
- Tüm controller'lar APIResponse formatını kullanır

### Veritabanı Migration (Production)
```bash
cd api
npm run migration:generate -- -n MigrationName
npm run migration:run
```

---

## 🔒 Güvenlik

- Şifreleme için bcrypt kullanılması önerilir
- JWT token authentication eklenmelidir
- Environment değişkenleri `.env` dosyasında saklanmalı
- `.env` dosyası `.gitignore`'a eklenmelidir

---

## 📄 Lisans

Bu proje özel bir projedir.

---

## 👥 Geliştirici

Sorukupu Ekibi

---

## 🐛 Bilinen Sorunlar

- PostgreSQL connection pool deprecation warning (çözüldü ✅)

---

## 📚 Daha Fazla Bilgi

- [API Dokümantasyonu](api/TYPEORM_README.md)
- [TypeORM Docs](https://typeorm.io/)
- [Next.js Docs](https://nextjs.org/docs)
- [React Native Docs](https://reactnative.dev/)
