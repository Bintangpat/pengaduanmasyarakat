Berikut adalah **Product Requirements Document (PRD)** untuk platform pengaduan masyarakat dengan pendekatan teknis yang modern dan terstruktur.

---

## ## 1. Product Overview
Platform ini dirancang untuk memfasilitasi komunikasi dua arah antara masyarakat dan otoritas terkait. Fokus utamanya adalah transparansi status pengaduan, penyebaran informasi melalui berita, dan manajemen acara komunitas.

---

## ## 2. User Roles & Permissions
| Role | Deskripsi | Permissions |
| :--- | :--- | :--- |
| **User** | Masyarakat umum | Melakukan pengaduan, melihat status, membaca berita/acara, komentar, dan daftar acara. |
| **Admin** | Otoritas/Petugas | Memberikan tanggapan pengaduan, mengubah status, mengelola berita, dan manajemen acara. |

---

## ## 3. Core Features & Functional Requirements

### ### 3.1. Sistem Pengaduan (Complaint System)
Fitur utama untuk melaporkan keluhan atau aspirasi.
* **Status Workflow:**
    * `Belum dibaca`: Status awal saat laporan dikirim.
    * `Sedang ditinjau`: Admin sedang memvalidasi isi laporan.
    * `Proses`: Laporan diteruskan ke instansi terkait.
    * `Selesaikan Pengaduan`: Tahap akhir penyelesaian di lapangan.
    * `Selesai`: Masalah teratasi dan laporan ditutup.
* **Relasi Tanggapan:** Setiap pengaduan dapat memiliki satu atau lebih tanggapan dari Admin untuk transparansi progres.

### ### 3.2. Berita & Interaksi (News & Comments)
Media informasi resmi dari pihak otoritas.
* **Konten:** Judul, isi (Markdown/Rich Text), gambar, dan kategori.
* **Relasi Komentar:** User dapat memberikan feedback atau diskusi di bawah setiap berita.

### ### 3.3. Manajemen Acara (Events & Visitors)
Agenda kegiatan masyarakat atau pemerintah.
* **Status Acara:**
    * `Akan datang`: Acara belum dimulai.
    * `Saat ini`: Acara sedang berlangsung.
    * `Sudah selesai`: Arsip acara.
* **Relasi Pengunjung:** User dapat mendaftar sebagai pengunjung untuk kuota atau pendataan.

---

## ## 4. Technical Stack & Security

### ### Backend (Node.js & Express)
* **Database:** **MongoDB (NoSQL)** dengan Mongoose untuk pemodelan data fleksibel.
* **Validation:** **Zod** untuk skema validasi *request body* dan *environment variables*.
* **Authentication:** **OAuth 2.0** (Google/GitHub) untuk kemudahan login masyarakat.
* **Security & Rate Limiting:** 
    * Implementasi **express-rate-limit** untuk mencegah serangan Brute Force dan Spamming pada API pengaduan.
    * JWT (JSON Web Token) untuk otorisasi akses antar role.

### ### Frontend (Next.js)
* **Rendering:** Server-Side Rendering (SSR) untuk SEO berita dan Static Site Generation (SSG) untuk detail acara.
* **State Management:** React Query (TanStack Query) untuk sinkronisasi data *real-time* status pengaduan.

---

## ## 5. Entity Relationship (NoSQL Schema Design)



### ### Collections Structure:
1.  **Users:** `id`, `name`, `email`, `role`, `oauth_provider_id`.
2.  **Complaints:** `id`, `user_id`, `title`, `description`, `category`, `status`, `images[]`.
3.  **Responses:** `id`, `complaint_id`, `admin_id`, `message`, `timestamp`.
4.  **News:** `id`, `title`, `content`, `author_id`, `comments_count`.
5.  **Comments:** `id`, `news_id`, `user_id`, `comment_text`.
6.  **Events:** `id`, `title`, `date`, `status`, `visitors[] (user_ids)`.

---

## ## 6. Non-Functional Requirements
* **Scalability:** Struktur NoSQL memastikan aplikasi tetap ringan meski data pengaduan membengkak.
* **Performance:** *Limiter* memastikan server tetap stabil saat trafik tinggi (misal: saat ada berita viral).
* **Usability:** Antarmuka Next.js yang responsif dengan fokus pada kemudahan navigasi bagi masyarakat awam.

---

## ## 7. Success Metrics
* Pengurangan waktu respon admin terhadap pengaduan baru.
* Tingkat partisipasi masyarakat dalam fitur "Pengunjung Acara".
* Transparansi data yang dapat dipantau langsung oleh User melalui pelacakan status.