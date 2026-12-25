# SiagaID — Frontend

SiagaID adalah aplikasi web untuk membantu masyarakat menemukan informasi layanan publik dan kontak darurat. Antarmuka menyediakan pencarian fasilitas, fasilitas terdekat berdasarkan lokasi, detail fasilitas, serta asisten percakapan.

> Repositori ini berisi frontend. Data fasilitas dan layanan asisten diambil dari backend melalui API; backend dan database tidak termasuk dalam repositori ini.

## Fitur

- Informasi nomor layanan darurat dan layanan publik.
- Pencarian fasilitas serta halaman detail fasilitas.
- Pencarian fasilitas di sekitar pengguna (memerlukan izin lokasi dari browser).
- Asisten percakapan.
- Antarmuka responsif.

## Teknologi

- Next.js 16 (App Router), React 19, dan TypeScript
- Tailwind CSS 4
- Lucide React

## Persyaratan

- Node.js versi 20.9 atau lebih baru (disarankan versi LTS yang kompatibel dengan Next.js 16).
- npm.
- Backend SiagaID yang dapat diakses. Secara default frontend mengharapkan backend di `http://localhost:8080`.

## Instalasi dan menjalankan secara lokal

1. Clone repositori dan masuk ke folder proyek:

   ```bash
   git clone https://github.com/reido-project/SiagaID-FE
   cd SiagaID-FE
   ```

2. Pasang dependensi:

   ```bash
   npm install
   ```

3. Salin `.env.example` menjadi `.env` dan sesuaikan URL backend:

   ```env
   API_URL=http://localhost:8080
   ```

   `API_URL` adalah alamat dasar backend yang dipanggil oleh route handler Next.js. Jangan menambahkan slash di akhir URL. File environment lokal tidak perlu dimasukkan ke repositori.

4. Pastikan backend berjalan dan dapat dijangkau, kemudian jalankan frontend:

   ```bash
   npm run dev
   ```

5. Buka [http://localhost:3000](http://localhost:3000).

## Perintah yang tersedia

| Perintah        | Kegunaan                                                                |
| --------------- | ----------------------------------------------------------------------- |
| `npm run dev`   | Menjalankan server development                                          |
| `npm run lint`  | Memeriksa kode dengan ESLint                                            |
| `npm run build` | Membuat build production                                                |
| `npm run start` | Menjalankan build production (jalankan `npm run build` terlebih dahulu) |

## Konfigurasi backend dan database

Frontend meneruskan permintaan API melalui route handler di `src/app/api/` ke backend yang ditentukan oleh `API_URL`. Endpoint frontend yang tersedia meliputi fasilitas, fasilitas terdekat, detail fasilitas, dan percakapan asisten. Jika backend tidak berjalan atau URL salah, data API tidak dapat dimuat.

Database dikelola oleh backend, bukan frontend ini. Untuk menjalankan aplikasi secara lengkap, siapkan backend beserta database sesuai dokumentasi backend, lalu arahkan `API_URL` ke server backend tersebut. Frontend tidak menyertakan skema, seed, atau migrasi database.

## Struktur direktori

```text
src/
├── app/
│   ├── (pages)/       # Halaman utama, pencarian, chat, detail fasilitas
│   └── api/           # Route handler/proxy API ke backend
├── components/        # Komponen antarmuka
└── hooks/             # Custom React hooks
public/                # Aset statis
```

## Catatan penggunaan

- Fitur fasilitas terdekat memerlukan akses lokasi. Izinkan akses lokasi pada browser saat diminta.
- Nomor darurat dan informasi layanan pada aplikasi sebaiknya diverifikasi dengan sumber resmi setempat sebelum digunakan.
- Gunakan library dan komponen pihak ketiga sesuai lisensinya. Kode dalam repositori ini harus tetap selaras dengan aplikasi yang dipresentasikan.
