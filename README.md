# Portofolio Althaf Farrel

Buka `index.html` di browser (atau pakai Live Server di VS Code).

## Struktur
- `index.html` — halaman utama
- `project.html` — template halaman detail project (jangan diubah, otomatis dari data)
- `js/data.js` — **SEMUA ISI WEBSITE ADA DI SINI** (profil, pengalaman, project, skill, sertifikat)
- `css/style.css` — tampilan; ganti warna di variabel `--accent` paling atas
- `assets/images/` — taruh semua gambar di sini

## Menambah project
1. Buka `js/data.js`, cari `const PROJECTS`.
2. Copy satu blok `{ slug: ..., ... }`, tempel di bawahnya, ganti isinya. `slug` harus unik (huruf kecil, pakai tanda `-`).
3. Taruh gambar cover di `assets/images/` dan samakan nama filenya di `cover`.
4. Isi `content` dengan blok `p` (paragraf), `h` (sub judul), `list` (poin), `image` (gambar + caption). Urutan bebas.

Halaman project dibuka lewat `project.html?p=<slug>`, jadi kartu di beranda otomatis menautkan ke sana.

## Foto profil & CV
Simpan foto sebagai `assets/images/profile.jpg`. Untuk tombol CV, taruh PDF di `assets/` lalu isi `cv` di `PROFILE`.
