# FinTrack Money

Aplikasi pencatatan keuangan pribadi: pemasukan, pengeluaran, dompet, transfer, anggaran, target tabungan, tagihan rutin, insight bulanan, dan notifikasi push.

- `frontend/` React 19 + Vite + Tailwind 4, PWA dengan service worker untuk push. Dideploy ke Netlify.
- `api/` Go (Gin + GORM + SQLite). Berjalan di laptop lewat pm2 dan diekspos dengan ngrok.

## Menjalankan API

1. Salin `api/.env.example` menjadi `api/.env`, lalu isi `SMTP_USER` dan `SMTP_PASS` (app password Gmail) untuk email lupa sandi.
2. Jalankan `powershell -ExecutionPolicy Bypass -File jalankan.ps1` dari folder ini. Skrip membangun API, menjalankannya di pm2 (`FintrackAPI`), dan menyalakan tunnel ngrok (`ngrok-tunnel`).

`JWT_SECRET` dan kunci VAPID untuk push dibuat otomatis saat pertama kali berjalan. Database `api/auth.db` tidak ikut ke git.

Tes API: `cd api && go test ./...`

## Frontend

```
cd frontend
npm install
npm run dev
```

Alamat API diatur lewat `VITE_API_URL` (bawaan: domain ngrok).

## Fitur

- Dompet dengan saldo otomatis dan transfer antar dompet
- Edit, hapus, cari, filter, ekspor Excel/CSV, dan impor mutasi bank/e-wallet
- Anggaran bulanan dengan notifikasi 80% dan terlampaui
- Target tabungan dengan hitungan setoran per bulan
- Tagihan rutin dengan pengingat H-n atau pencatatan otomatis
- Skor kesehatan keuangan, prediksi pengeluaran akhir bulan, streak, hari tanpa pengeluaran, kalender pengeluaran
- Notifikasi push, pengingat harian, dan rekap mingguan
- Mode privasi untuk menyembunyikan nominal
