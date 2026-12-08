# FinTrack Money

Aplikasi pencatatan keuangan pribadi: pemasukan, pengeluaran, dompet, transfer, anggaran, target tabungan, tagihan rutin, insight bulanan, dan notifikasi push.

- `frontend/` React 19 + Vite + Tailwind 4, PWA dengan service worker untuk push. Dideploy ke Netlify.
- `api/` Go (Gin + GORM). Produksi berjalan di VPS (systemd `fintrack-api` di balik nginx) di https://fintrack-api.mibersduoanam.my.id dengan database PostgreSQL Neon.

## API

- Perbarui server: `powershell -ExecutionPolicy Bypass -File api/deploy/deploy.ps1`
- Jalankan lokal: salin `api/.env.example` ke `api/.env`, lalu `cd api && go run .` (tanpa `DATABASE_URL` memakai SQLite).
- Tes: `cd api && go test ./...`

## Frontend

```
cd frontend
npm install
npm run dev
```

Alamat API diatur lewat `VITE_API_URL` (bawaan: https://fintrack-api.mibersduoanam.my.id). Netlify membangun frontend dari repo `frontend-fintrack`.

## Fitur

- Dompet dengan saldo otomatis dan transfer antar dompet
- Edit, hapus, cari, filter, ekspor Excel/CSV, dan impor mutasi bank/e-wallet
- Anggaran bulanan dengan notifikasi 80% dan terlampaui
- Target tabungan dengan hitungan setoran per bulan
- Tagihan rutin dengan pengingat H-n atau pencatatan otomatis
- Skor kesehatan keuangan, prediksi pengeluaran akhir bulan, streak, hari tanpa pengeluaran, kalender pengeluaran
- Notifikasi push, pengingat harian, dan rekap mingguan
- Mode privasi untuk menyembunyikan nominal

## Lisensi

Kode ini dirilis dengan [Lisensi MIT](LICENSE). Kamu bebas memakai, mengubah, dan membagikannya, asal pemberitahuan hak cipta di file `LICENSE` tetap disertakan.
