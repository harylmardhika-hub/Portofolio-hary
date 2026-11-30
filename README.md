<div align="center">

# Hary Mardhika — Quality Assurance & Payment Systems

**Personal Portfolio & Live Product Hub**

[![Live Portfolio](https://img.shields.io/badge/Live-harymardhika.my.id-20241f?style=flat-square)](https://harymardhika.my.id)
[![KomuterKu KRL](https://img.shields.io/badge/App-komuterku.harymardhika.my.id-0072bc?style=flat-square)](https://komuterku.harymardhika.my.id)
[![Hosted on Cloudflare Pages](https://img.shields.io/badge/Hosting-Cloudflare%20Pages-f38020?style=flat-square&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![Zero Dependencies](https://img.shields.io/badge/Stack-Vanilla%20HTML%20·%20CSS%20·%20JS-4d7c0f?style=flat-square)](#arsitektur--struktur-folder)

</div>

---

## Ringkasan

Repositori ini berisi landing page portofolio **Hary Mardhika** — Quality Assurance dengan fokus pada pengujian **sistem pembayaran**, **validasi API transaksi**, **rekonsiliasi & integritas data**, serta pengembangan aplikasi web/PWA pendukung produktivitas.

Dirancang ringan tanpa *third-party runtime dependencies* (~70 KB total aset ter-publish), mendukung **tema terang & gelap**, animasi *scroll reveal*, desain responsif penuh, dan di-hosting pada **Cloudflare Pages**.

## Tautan Live & Ekosistem Domain

| Layanan | Alamat Produksi | Hosting | Keterangan |
| :--- | :--- | :--- | :--- |
| **Portofolio Utama** | [harymardhika.my.id](https://harymardhika.my.id) | Cloudflare Pages (`portofolio-hary`) | Profil, pengalaman QA, studi kasus, & kontak |
| **KomuterKu · Jadwal KRL** | [komuterku.harymardhika.my.id](https://komuterku.harymardhika.my.id) | Cloudflare Pages (`komuterku-krl`) | Aplikasi jadwal KRL Jabodetabek Web & Android PWA |
| **QA Command Center** | [qa-matrix-tools-production.up.railway.app](https://qa-matrix-tools-production.up.railway.app/login.html) | Railway | Platform end-to-end test automation SPPTDLN |

---

## Sorotan Pengalaman & Proyek (`#work`)

| # | Proyek | Periode / Kategori | Fokus Utama |
| :-: | :--- | :--- | :--- |
| `01` | **SPP-TDLN · API & Rekonsiliasi** | 2025 — Sekarang | Pengujian transaksi cross-border, log database, laporan settlement, VAT, & pemantauan SLA |
| `02` | **Alur Pembayaran & Switching** | 2023 — 2025 | Validasi transaksi ATM, kode standar, QR on-us/off-us, dan rekonsiliasi laporan backoffice |
| `03` | **Pengujian Sistem Kredit** | 2022 — 2023 | Pengujian manual & skenario alur Wholesale Credit dalam proses Agile (Jira) |
| `04` | **PRIDE · Enterprise Portal** | 2018 | Pengujian 6 modul & penyusunan dokumentasi skenario uji (~185 halaman) |
| `05` | **QA Command Center** | Automation Platform | Orkestrasi skenario end-to-end SPPTDLN (Verify, Decline, Chargeback, dsb.) |
| `06` | **KomuterKu · Jadwal KRL** | Web & Android PWA | Jadwal KRL real-time Jabodetabek, preset rute, transit otomatis, GPS terdekat, & alarm anti-kebablasan |

---

## Arsitektur & Struktur Folder

```text
portofolio-hary/
├── public/                        # Direktori publish Cloudflare Pages (~70 KB)
│   ├── index.html                 # Halaman utama (semantik, SEO, OpenGraph)
│   ├── _headers                   # Security & caching headers Cloudflare Pages
│   ├── _redirects                 # Redirect otomatis www -> apex domain
│   ├── assets/
│   │   ├── brand-mark.svg         # Logo HM (header & footer)
│   │   └── favicon.svg            # Ikon tab browser
│   ├── styles/
│   │   └── main.css               # Sistem desain editorial (light & dark theme)
│   └── scripts/
│       └── main.js                # Menu mobile, reveal observer, tema, copy email
├── server/
│   └── dev-server.js              # Static preview server lokal (Node.js native)
├── archive/
│   └── mascot-concepts/           # Arsip konsep ilustrasi (di luar build publish)
├── wrangler.jsonc                 # Konfigurasi proyek Cloudflare Pages
├── package.json
└── README.md
```

---

## Menjalankan Secara Lokal

Membutuhkan **Node.js ≥ 20** (tanpa perlu `npm install`):

```bash
# Jalankan server lokal di http://localhost:3001
npm start

# Mode auto-reload saat mengedit server
npm run dev
```

Ubah port bila diperlukan lewat variabel lingkungan `PORT` (mis. `PORT=4000 npm start`).

---

## Deployment ke Cloudflare Pages

### Opsi 1 — Otomatis via GitHub (Direkomendasikan)
1. Buka **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Hubungkan repositori `harylmardhika-hub/Portofolio-hary`.
3. Gunakan pengaturan build berikut:
   - **Production branch:** `main`
   - **Framework preset:** `None`
   - **Build command:** *(kosongkan)*
   - **Build output directory:** `public`
4. Di tab **Custom domains**, sambungkan `harymardhika.my.id` dan `www.harymardhika.my.id`.

### Opsi 2 — Deploy Manual via Wrangler CLI
```bash
npx wrangler login
npm run deploy:cf
```

---

## Privasi & Kerahasiaan

Seluruh studi kasus dan ringkasan pengalaman perusahaan ditulis pada tingkat umum tanpa mencantumkan tangkapan layar sistem produksi, kredensial, maupun data nasabah.

## Kontak

- **Website:** [harymardhika.my.id](https://harymardhika.my.id)
- **Email:** `harymardhika@gmail.com`
