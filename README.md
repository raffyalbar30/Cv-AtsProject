# CV ATS Scanner Berbasis Artificial Intelegent ( AI )
 
Banyak CV fresh graduate gugur sebelum sempat dibaca recruiter karena tidak lolos penyaringan Applicant Tracking System (ATS). Aku membangun CV ATS Scanner untuk membantu pencari kerja mengetahui kelemahan CV mereka sebelum melamar.

Pengguna cukup meng-upload CV dan, kalau mau, mengisi posisi yang dilamar. AI kemudian menganalisis format dan keterbacaan, struktur bagian, kata kunci, serta isi dan pencapaian. Hasilnya berupa skor ATS, ringkasan, daftar kelebihan dan kekurangan, saran perbaikan sesuai prioritas, dan laporan yang bisa diunduh.

🛠️ **Tech stack:** React, Vite, Tailwind CSS, React Router, REST API, AI<br>
🔗 **GitHub Frontend:** [raffyalbar30/Cv-AtsProject](https://github.com/raffyalbar30/Cv-AtsProject)<br>
🔗 **GitHub Backend:** [raffyalbar30/CV-ATS-BE](https://github.com/raffyalbar30/CV-ATS-BE)<br>
 
<!-- Tambahkan screenshot / GIF demo, misalnya: ![Halaman hasil scan](docs/result.png) -->
  <div>
     <img src="docs/images/ss6.png" alt="Scanner CV preview" width="800" />
  </div>
---
 
## ✨ Fitur
 
- **Upload CV** — klik atau drag & drop, format PDF / DOC / DOCX, maksimal 5 MB
- **Posisi target (opsional)** — analisis kata kunci disesuaikan dengan posisi yang dilamar
- **Analisis CV berbasis AI**, mencakup:
  - Format & keterbacaan
  - Struktur bagian CV
  - Kata kunci (yang sudah ada & yang disarankan ditambah)
  - Isi & pencapaian
  - Kelebihan dan kekurangan CV
- **Skor ATS (0–100)** beserta rincian skor per aspek
- **Ringkasan AI** dan **saran perbaikan** dengan tingkat prioritas (Penting / Sedang / Ringan)
- **Download laporan** hasil scan
- Halaman **Landing**, **About**, **Contact**, **FAQ**, dan **404**
- Tampilan responsif (desktop & mobile)
 
## 🛠️ Tech Stack
 
| Bagian | Teknologi |
|---|---|
| Framework | [React 19](https://react.dev) |
| Build tool | [Vite](https://vite.dev) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Routing | [React Router v7](https://reactrouter.com) |
| Ikon | [React Icons](https://react-icons.github.io/react-icons/) |
| Linting | ESLint |
 
## 🧭 Cara Kerja
 
```
┌──────────────┐   POST file + posisi   ┌──────────────┐   prompt + teks CV   ┌──────────┐
│  Frontend    │ ─────────────────────▶ │   Backend    │ ───────────────────▶ │ Model AI │
│ (repo ini)   │ ◀───────────────────── │    (API)     │ ◀─────────────────── │          │
└──────────────┘    JSON hasil analisis └──────────────┘    hasil analisis    └──────────┘
```
 
1. Pengguna meng-upload CV di halaman **Scan CV**.
2. Frontend mengirim file ke backend lewat `multipart/form-data`.
3. Backend mengekstrak teks CV, mengirimkannya ke model AI, lalu mengembalikan hasil analisis dalam bentuk JSON.
4. Frontend menampilkan hasilnya di halaman **Hasil Scan**.
 
> Repo ini berisi **frontend** saja. Proses ekstraksi CV dan analisis AI berjalan di backend.
 
## 🚀 Menjalankan Secara Lokal
 
### Prasyarat
- Node.js 20 atau lebih baru
- npm
- Backend CV ATS Scanner yang sudah berjalan
 
### Langkah
 
```bash
# 1. Clone repo
git clone https://github.com/raffyalbar30/Cv-AtsProject.git
cd Cv-AtsProject
 
# 2. Install dependency
npm install
 
# 3. Buat file .env (lihat bagian Environment Variables)
 
# 4. Jalankan development server
npm run dev
```
 
Buka `http://localhost:5173` di browser.
 
### Environment Variables
 
Buat file `.env` di root project:
 
```env
# URL endpoint backend untuk scan CV
VITE_BACK_END_APIKEY=http://localhost:3000/api/scan
```
 
> ⚠️ Semua variabel berawalan `VITE_` ikut ter-bundle ke browser dan bisa dilihat siapa saja. **Jangan pernah** menaruh API key model AI di sini — simpan API key hanya di backend.
 
### Scripts
 
| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Build untuk production ke folder `dist/` |
| `npm run preview` | Menjalankan hasil build secara lokal |
| `npm run lint` | Mengecek kode dengan ESLint |
 
## 🔌 Kontrak API
 
Frontend mengharapkan backend menyediakan endpoint berikut.
 
### Request
 
`POST {VITE_BACK_END_APIKEY}` dengan body `multipart/form-data`:
 
| Field | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `file` | File | Ya | CV (PDF / DOC / DOCX, maks. 5 MB) |
| `targetRole` | string | Tidak | Posisi yang dilamar, contoh: `Frontend Developer` |
 
### Response sukses (`200 OK`)
 
```json
{
  "fileName": "CV_Budi.pdf",
  "role": "Frontend Developer",
  "score": 78,
  "scoreLabel": "Cukup baik",
  "breakdown": [
    { "label": "Format & keterbacaan", "value": 85 },
    { "label": "Struktur bagian CV", "value": 80 },
    { "label": "Kata kunci", "value": 62 },
    { "label": "Isi & pencapaian", "value": 70 }
  ],
  "summary": "CV kamu sudah rapi dan mudah dibaca sistem ATS, tetapi ...",
  "tips": [
    {
      "level": "Penting",
      "title": "Tambahkan kata kunci teknis",
      "body": "Posisi Frontend Developer biasanya mencari kata kunci seperti ..."
    }
  ],
  "keywordsFound": ["JavaScript", "HTML", "CSS"],
  "keywordsMissing": ["React", "REST API", "Git"],
  "strengths": ["Struktur CV jelas dan konsisten"],
  "downloadUrl": "https://.../laporan.pdf"
}
```
 
- `level` pada `tips` bernilai `Penting`, `Sedang`, atau `Ringan`.
- `score` dan `breakdown[].value` bernilai 0–100.
 
### Response gagal
 
Status selain `2xx` dengan body:
 
```json
{ "message": "Format file tidak didukung" }
```
 
Pesan pada `message` akan ditampilkan ke pengguna.
 
## 📁 Struktur Folder
 
```
src/
├── Pages/        # Halaman per route (Landing, Scan, Hasil, About, Contact)
├── Layouts/      # Section besar & layout (Navbar, Footer, FAQ, hasil scan, 404)
├── Components/   # Komponen kecil yang dipakai ulang (UploadBox, ScoreRing, ResultTabs, ...)
├── assets/       # Gambar & aset statis yang di-import
├── App.jsx       # Definisi route
└── main.jsx      # Entry point
public/           # Favicon & gambar statis
```
 
### Route
 
| Path | Halaman |
|---|---|
| `/` | Landing page |
| `/Scanning-CV` | Upload & scan CV |
| `/Results-CV` | Hasil analisis CV |
| `/About` | Tentang aplikasi |
| `/Contact` | Form kontak |
| `*` | Halaman 404 |
 
## 🔒 Privasi
 
CV berisi data pribadi. File yang di-upload hanya dipakai untuk proses analisis dan tidak dibagikan ke pihak lain.
<!-- Sesuaikan dengan perilaku backend yang sebenarnya, misalnya: "File langsung dihapus setelah analisis selesai." -->
 
## 🗺️ Roadmap
 
- [ ] Simpan hasil scan agar tidak hilang saat halaman di-refresh
- [ ] Hubungkan form kontak ke layanan email
- [ ] Riwayat scan untuk pengguna
- [ ] Mode bandingkan CV dengan deskripsi lowongan (job description)
- [ ] Deploy frontend & backend

<table>
   <tr>
    <td><img src="docs/images/ss1.png" alt="Screenshot 1" width="100%"/></td>
    <td><img src="docs/images/ss2.png" alt="Screenshot 2" width="100%"/></td>
    <td><img src="docs/images/ss3.png" alt="Screenshot 3" width="100%"/></td>
  </tr>
  <tr>
    <td><img src="docs/images/ss4.png" alt="Screenshot 4" width="100%"/></td>
    <td><img src="docs/images/ss5.png" alt="Screenshot 5" width="100%"/></td>
    <td><img src="docs/images/ss6.png" alt="Screenshot 6" width="100%"/></td>
  </tr>
</table>
 
## 🤝 Kontribusi
 
Saran dan kontribusi sangat terbuka. Silakan buka *issue* atau kirim *pull request*.
 
## 👤 Author
 
**Raffy-samaa**
- GitHub: [@raffyalbar30](https://github.com/raffyalbar30)
- Instagram: [@raffy_samaa](https://www.instagram.com/raffy_samaa/)
- LinkedIn: [mohammadraffyalbar](https://www.linkedin.com/in/mohammadraffyalbar/)
- Back-end: [dana-cermat-be](https://github.com/raffyalbar30/dana-cermat-be)

---

<div align="center">
If this project helped you, consider leaving a ⭐
</div>

 
