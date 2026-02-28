# Sorukupu Web

Twitter benzeri, mobil-first soru akışı arayüzü. `axios` ile API'ye bağlanır.

## Kurulum

```bash
cd web
npm install
```

## Ortam Değişkenleri

`.env.local` dosyası oluşturun:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
NEXT_PUBLIC_API_ORIGIN=http://localhost:3000
```

## Çalıştırma

```bash
npm run dev
```

## Özellikler

- Twitter benzeri mobil akış görünümü
- Soru paylaşma (metin + görsel)
- Kategori ve sınav tipi seçimi
- Soru beğenme (toggle)
- Soruya yorum ekleme
- Akış üzerinde soru listesi

## Akış Diyagramı

```mermaid
flowchart TD
	A[Uygulama açılır] --> B[GET /api/v1/questions]
	A --> C[GET /api/v1/taxonomy/categories]
	A --> D[GET /api/v1/taxonomy/exam-types]
	B --> E[Feed render edilir]
	C --> F[Composer select alanları dolar]
	D --> F
	F --> G[Kullanıcı soru + resim girer]
	G --> H[POST /api/v1/questions multipart/form-data]
	H --> I[API kayıt + opsiyonel resim yolu]
	I --> B
```
