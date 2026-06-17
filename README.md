# Running Vision

Running Vision adalah website editorial bertema olahraga lari. Project ini menggunakan Next.js untuk frontend, Express.js untuk backend, MySQL untuk database, dan opsional YouTube Data API v3 untuk mengambil metadata video.

Frontend dan backend dibuat terpisah agar lebih mudah dikembangkan, diuji, dan dideploy.

## Tech Stack

* Frontend: Next.js
* Backend: Express.js
* Database: MySQL / MariaDB
* Styling: CSS dan Tailwind
* Optional API: YouTube Data API v3

## Struktur Project

```text
running-vision/
|-- apps/
|   |-- api/
|   |   |-- src/
|   |   |   |-- config.js
|   |   |   |-- db.js
|   |   |   |-- repository.js
|   |   |   |-- routes.js
|   |   |   |-- server.js
|   |   |   |-- validation.js
|   |   |   `-- youtube.js
|   |   `-- package.json
|   |
|   `-- web/
|       |-- public/
|       |   `-- assets/
|       |       |-- article/
|       |       |-- home/
|       |       |-- ideas/
|       |       `-- music/
|       |-- src/
|       |   |-- app/
|       |   |-- components/
|       |   |-- api.js
|       |   `-- descriptions.js
|       `-- package.json
|
|-- database/
|   |-- schema.sql
|   `-- seed.sql
|
|-- .env.example
|-- package.json
`-- README.md
```

Semua gambar website berada di:

```text
apps/web/public/assets/
```

## Fitur Utama

* Halaman Home
* Halaman Ideas
* Halaman Article
* Halaman Music
* Section video
* Search content
* Newsletter subscriber
* API health check
* CRUD admin untuk Ideas dan Articles
* Integrasi YouTube API opsional

## Local URL

Frontend:

```text
http://localhost:3000
```

Backend API:

```text
http://localhost:4000/api/v1
```

Health check:

```text
http://localhost:4000/api/v1/health
```

phpMyAdmin:

```text
Buka melalui XAMPP Control Panel
```

## Environment

Salin file `.env.example` menjadi `.env`.

Contoh konfigurasi lokal:

```env
NODE_ENV=development
API_PORT=4000
WEB_ORIGIN=http://localhost:3000

ADMIN_API_KEY=replace-with-a-long-random-secret

DB_HOST=127.0.0.1
DB_PORT=3300
DB_USER=root
DB_PASSWORD=
DB_NAME=running_vision
DB_CONNECTION_LIMIT=10

YOUTUBE_API_KEY=
YOUTUBE_CACHE_TTL_SECONDS=900

API_INTERNAL_URL=http://127.0.0.1:4000/api/v1
API_PROXY_TARGET=http://127.0.0.1:4000
NEXT_PUBLIC_API_URL=http://127.0.0.1:4000/api/v1
```

Catatan:

* File `.env` tidak boleh di-push ke GitHub.
* File `.env.example` boleh di-push ke GitHub.
* `YOUTUBE_API_KEY` boleh dikosongkan.
* Jika `YOUTUBE_API_KEY` kosong, video tetap tampil dari database.
* Untuk XAMPP lokal, sesuaikan `DB_PORT` dengan port MySQL yang aktif.

## Setup Lokal

Install dependency dari root project:

```powershell
npm install
```

Buat database di MySQL atau phpMyAdmin dengan nama:

```text
running_vision
```

Import schema:

```powershell
npm run db:setup
```

Jika project menggunakan script terpisah, jalankan:

```powershell
npm run db:migrate
npm run db:seed
```

Jalankan backend:

```powershell
cd apps/api
npm run dev
```

Jalankan frontend:

```powershell
cd apps/web
npm run dev
```

Buka website:

```text
http://localhost:3000
```

## Database

Database utama bernama:

```text
running_vision
```

Tabel utama:

* users
* home_stories
* ideas
* articles
* videos
* music_tracks
* newsletter_subscribers

Data awal disimpan di:

```text
database/seed.sql
```

Struktur tabel disimpan di:

```text
database/schema.sql
```

## API Endpoint

Root API:

```text
GET /api/v1
```

Health check:

```text
GET /api/v1/health
```

Content:

```text
GET /api/v1/content/home
GET /api/v1/ideas
GET /api/v1/ideas/:slug
GET /api/v1/articles
GET /api/v1/articles/:slug
GET /api/v1/music
GET /api/v1/videos
```

Newsletter:

```text
POST /api/v1/newsletter
```

Contoh body newsletter:

```json
{
  "email": "test@example.com"
}
```

Admin CRUD Ideas dan Articles menggunakan header:

```text
x-api-key: ADMIN_API_KEY
```

## YouTube API

YouTube API bersifat opsional.

Jika `YOUTUBE_API_KEY` kosong, backend akan memakai data video dari database.

Status dapat dilihat dari endpoint:

```text
GET /api/v1/health
```

Contoh status aman:

```json
{
  "status": "ok",
  "dependencies": {
    "database": "connected",
    "youtube": "fallback"
  }
}
```

`youtube: fallback` bukan error. Itu berarti backend memakai data video dari database.

## Testing Manual

Cek backend:

```text
http://localhost:4000/api/v1/health
```

Cek data home:

```text
http://localhost:4000/api/v1/content/home
```

Cek ideas:

```text
http://localhost:4000/api/v1/ideas
```

Cek articles:

```text
http://localhost:4000/api/v1/articles
```

Cek music:

```text
http://localhost:4000/api/v1/music
```

Cek videos:

```text
http://localhost:4000/api/v1/videos
```

## Build Production

Build project:

```powershell
npm run build
```

Jalankan production mode:

```powershell
npm run start
```

## Rencana Deploy

Rekomendasi deploy:

* Frontend: Vercel
* Backend: Render
* Database: Aiven MySQL

Environment untuk production perlu menyesuaikan:

```env
NODE_ENV=production
WEB_ORIGIN=https://domain-frontend.vercel.app
DB_HOST=host-database-aiven
DB_PORT=port-database-aiven
DB_USER=user-database-aiven
DB_PASSWORD=password-database-aiven
DB_NAME=running_vision
ADMIN_API_KEY=secret-production-key
```

## Catatan Keamanan

* Jangan upload `.env` ke GitHub.
* Jangan simpan password database di README.
* Gunakan `ADMIN_API_KEY` yang panjang saat production.
* Batasi akses database production.
* Gunakan API key YouTube hanya di backend.

## Status Project

Project sudah mendukung:

* Frontend Next.js
* Backend Express.js
* Database MySQL
* API content dinamis
* Newsletter subscriber
* YouTube fallback
* Struktur siap deploy
