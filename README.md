# Smart RT - Sistem Manajemen Lingkungan Pintar 🏘️

Aplikasi Web **Smart RT** adalah sistem prototipe frontend yang dikembangkan berdasarkan Daily Project 6. Sistem ini memberikan inovasi modern bagi kehidupan bertetangga dengan mendigitalisasi pengelolaan keuangan, keamanan (panic button & ronda-scan), dan demokrasi warga (e-voting).

## 🚀 Live Demo & Repository
- **Web App (Vercel):** [https://smartrt-web.vercel.app](https://smartrt-web.vercel.app)
- **Source Code (GitHub):** [https://github.com/MIdhoo/SmartRT-Web](https://github.com/MIdhoo/SmartRT-Web)

---

## 📋 Aspek Kualitas & Tabel Pengujian
Pengujian aplikasi Smart RT mengacu pada standar ISO 25010 (*Software Quality Metrics*) untuk memvalidasi keberhasilan prototipe desain Daily Project 6.

### 1. Functional Suitability (Fungsionalitas)
Aplikasi harus dapat menjalankan fungsi-fungsi esensial yang dijanjikan.

| No | Fitur / Skenario Uji | Prosedur Pengujian | Hasil Harapan (Expected Result) | Status |
|----|----------------------|--------------------|---------------------------------|--------|
| 1 | Panic Button | Warga menekan tombol merah besar berlabel "SOS" di halaman Home. | Status UI berubah menjadi merah, muncul alert "Mengirim Sinyal Darurat...", kembali aman setelah 5 detik. | ✅ Lulus |
| 2 | E-Voting Warga | Warga masuk ke tab Voting dan menekan tombol Setuju/Tolak. | Menampilkan feedback "Suara Anda telah masuk" (centang hijau) dan tombol pilihan terkunci. | ✅ Lulus |
| 3 | Dashboard Info | Warga melihat halaman Home saat pertama kali login. | Menampilkan tagihan iuran, kas RT real-time, dan menu akses cepat. | ✅ Lulus |
| 4 | Ronda Checkpoint | Petugas Ronda memilih tab "Patroli" dan menekan tombol Kamera. | Menampilkan antarmuka untuk Scanner QR Code dan memunculkan riwayat checkpoint. | ✅ Lulus |
| 5 | Authentication & Admin | Login menggunakan NIK admin dan masuk ke Dasbor RT untuk menambah akun warga. | Sistem mengarahkan ke dasbor RT. Warga baru berhasil disimpan di LocalStorage dan bisa dipakai login. | ✅ Lulus |

### 2. Usability (Kemudahan Penggunaan)
Aplikasi harus mudah dimengerti, ringan dilihat, dan memiliki navigasi yang intuitif untuk segala usia (bahkan manula).

| No | Skenario Uji | Target Kemudahan | Hasil Evaluasi (Usability Test) | Status |
|----|--------------|------------------|---------------------------------|--------|
| 1 | Navigasi Tab Bawah | Warga memindahkan layar dari Home ke Voting. | Transisi terjadi instan, ikon menu di-highlight jelas (warna berubah jadi biru aktif). | ✅ Lulus |
| 2 | Kejelasan Tombol Darurat | Mencari fungsi bantuan keamanan saat panik. | Tombol diletakkan persis di tengah layar, warna gradasi merah, memiliki animasi *pulsing* agar langsung terlihat. | ✅ Lulus |
| 3 | Aksesibilitas Warna | Keterbacaan teks di dalam aplikasi. | Menggunakan skema warna kontras tinggi (Glassmorphism dark-card) melawan teks putih/biru pastel. Sangat jelas terbaca. | ✅ Lulus |

### 3. Performance Efficiency (Kinerja)
Aplikasi Web harus memuat dengan sangat cepat (Lightweight).

| No | Pengujian | Target Kinerja | Hasil Observasi | Status |
|----|-----------|----------------|-----------------|--------|
| 1 | First Contentful Paint | Layar utama harus termuat kurang dari 2 detik. | Komponen React dimuat < 0.5 detik karena tidak memiliki asset gambar berat (semua styling via CSS murni/gradien). | ✅ Lulus |
| 2 | Respon Tombol Interaktif | State aplikasi (berpindah tab) terjadi instan tanpa *loading spinner*. | Render ulang komponen memakan waktu < 50ms per pergantian tab. | ✅ Lulus |

---

## 💻 Cara Menjalankan Secara Lokal (Local Development)

Jika Anda ingin menjalankan aplikasi ini di komputer sendiri:

1. **Pastikan sudah meng-install Node.js**.
2. Buka folder dari terminal:
   ```bash
   cd SmartRT-Web
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Jalankan server lokal:
   ```bash
   npm run dev
   ```
5. Buka link (biasanya `http://localhost:5173`) di browser. 

---
*Dikembangkan untuk Tugas Praktikum Perancangan Sistem (Daily Project 7) - (c) 2026*
