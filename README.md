# Portofolio Android Developer — Siap Deploy ke GitHub Pages

Template source code statis (**HTML, CSS, dan JavaScript murni** tanpa proses build) untuk website portofolio **Android Developer**. Seluruh tautan aset menggunakan path relatif sehingga langsung berjalan baik di `https://<username>.github.io/` maupun `https://<username>.github.io/<nama-repo>/`.

## Struktur Folder

```text
android-portfolio/
├── index.html                        # Struktur HTML5 semantik & SEO meta tag
├── styles.css                        # Design system CSS (mode terang & gelap)
├── app.js                            # Data proyek, filter, modal, penjelajah Kotlin & form
├── assets/
│   ├── sakunusa.jpg
│   ├── larikini.jpg
│   ├── catatkerja.jpg
│   └── composekit.jpg
├── .nojekyll                         # Menonaktifkan pemrosesan Jekyll di GitHub Pages
├── .gitignore
└── .github/workflows/deploy-pages.yml # Workflow deploy otomatis GitHub Pages
```

## Cara Publish ke `github.io`

### 1. Buat Repository di GitHub
- Untuk URL utama **`https://<username>.github.io`**: buat repository publik dengan nama persis `<username>.github.io`.
- Untuk URL proyek **`https://<username>.github.io/<nama-repo>`**: buat repository publik dengan nama bebas (misalnya `android-portfolio`).

### 2. Push Source Code ke Branch `main`
Jalankan perintah berikut dari dalam folder `android-portfolio/`:

```bash
git remote add origin https://github.com/<username>/<nama-repo>.git
git branch -M main
git push -u origin main
```

### 3. Aktifkan GitHub Pages
1. Buka repository Anda di GitHub → **Settings** → **Pages**.
2. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions** (atau **Deploy from a branch** → branch `main` / `/ (root)` jika tidak ingin memakai workflow).
3. Tunggu sekitar 1 menit hingga workflow **Deploy ke GitHub Pages** selesai berwarna hijau. Situs langsung aktif di URL GitHub Pages Anda.

> **Tips Upload Tanpa Git:** Anda juga bisa mengekstrak file `android-portfolio-github-io.zip`, lalu pilih **Add file → Upload files** langsung dari halaman repository GitHub (pastikan folder `assets/` dan file `.nojekyll` ikut terunggah).

## Kustomisasi Data

- **Nama, bio, pengalaman, tulisan & tautan sosial**: edit langsung di `index.html`.
- **Daftar proyek, studi kasus, potongan kode Kotlin & alamat email**: edit konstanta `EMAIL`, `PROJECTS`, `ARCH_LAYERS`, dan `RAW_CODE` di bagian atas `app.js`.
- **Gambar mockup aplikasi**: ganti file di folder `assets/` dengan nama file yang sama (disarankan rasio `4:3`).
- **Formulir kontak (opsional)**: saat ini form menggunakan validasi sisi klien (mode demo). Untuk menerima pesan nyata di situs statis GitHub Pages, hubungkan atribut `action` pada `<form id="contactForm">` ke layanan seperti Formspree atau Web3Forms.
- **Custom Domain (opsional)**: tambahkan domain Anda melalui menu **Settings → Pages → Custom domain** di GitHub (GitHub akan otomatis membuat file `CNAME`).

## Pratinjau Lokal

Jalankan server statis sederhana dari dalam folder `android-portfolio/`:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.
