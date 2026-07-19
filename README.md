# 🌌 Glassmorphism Personal Portfolio — Dokumentasi Lengkap

> Website portofolio pribadi modern dengan gaya **Glassmorphism**, Dark/Light Mode, animasi interaktif, dan sepenuhnya responsif.

---

## 📁 Struktur File

```
portfolio-glassmorphism/
├── index.html          # Struktur utama halaman (HTML5 Semantik)
├── style.css           # Semua styling, variabel tema, animasi, responsive
├── script.js           # Semua interaktivitas (tema, typing, tilt, filter, dll)
├── start-dev.sh        # Script untuk jalankan dev server + tunnel publik
├── assets/
│   ├── avatar.jpg      # Foto profil kamu
│   ├── project1.jpg    # Gambar proyek 1
│   ├── project2.jpg    # Gambar proyek 2
│   └── project3.jpg    # Gambar proyek 3
└── README.md           # Dokumentasi ini
```

---

## ✨ Fitur yang Ada

| Fitur | Keterangan |
|---|---|
| 🌙 Dark / Light Mode | Toggle manual + tersimpan otomatis di browser |
| 🔤 Typing Effect | Animasi teks keahlian yang berganti otomatis |
| 🃏 3D Tilt Card | Kartu proyek miring 3D mengikuti kursor |
| 🔍 Filter Proyek | Saring proyek berdasarkan kategori (Web/Design) |
| 🖱️ Custom Cursor | Kursor neon interaktif (Desktop only) |
| 📱 Responsive | Menyesuaikan HP, Tablet, hingga Desktop |
| 📬 Formulir Kontak | Validasi instan + modal konfirmasi sukses |
| 🌐 Glassmorphism | Efek kaca nyata dengan backdrop-filter blur |

---

## ⚙️ Cara Kustomisasi

### 1. Ganti Data Pribadi di index.html

Cari dan ganti bagian berikut sesuai data kamu:

```html
<!-- Logo Navbar -->
<a href="#home"><span>&lt;</span>NamaKamu<span>/&gt;</span></a>

<!-- Hero Section -->
<h1>Hi, I'm <span class="gradient-text">NamaKamu</span></h1>

<!-- Profil Info -->
<h3>NamaKamu</h3>
<p>Frontend Engineer & Designer</p>
```

---

### 2. Ganti Daftar Keahlian (Typing Effect) di script.js

Cari baris ini dan edit array-nya:

```javascript
const professions = ['Frontend Developer', 'UI/UX Designer', 'Tech Enthusiast', 'Problem Solver'];
```

---

### 3. Ganti Foto Profil & Gambar Proyek

- **Foto Profil**: Ganti file assets/avatar.jpg (nama file harus tetap avatar.jpg)
- **Gambar Proyek**: Ganti assets/project1.jpg, project2.jpg, project3.jpg
- Ukuran ideal: **1280x720px** (rasio 16:9)

---

### 4. Ubah Info Proyek di index.html

Struktur kartu proyek:

```html
<div class="project-card glass" data-category="web">
    <!-- data-category: "web" atau "design" -->
    <div class="project-img-wrapper">
        <img src="assets/project1.jpg" alt="Nama Proyek" class="project-img">
        <div class="project-overlay">
            <a href="LINK_GITHUB" class="project-link"><i class="fa-brands fa-github"></i></a>
            <a href="LINK_DEMO" class="project-link"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
    </div>
    <div class="project-info">
        <span class="project-category">Web Application</span>
        <h3>Nama Proyek</h3>
        <p>Deskripsi singkat proyek kamu...</p>
        <div class="project-tags">
            <span class="tag">React</span>
            <span class="tag">CSS</span>
        </div>
    </div>
</div>
```

---

### 5. Ganti Link Sosial Media di index.html

```html
<a href="https://github.com/username" class="social-icon"><i class="fa-brands fa-github"></i></a>
<a href="https://linkedin.com/in/username" class="social-icon"><i class="fa-brands fa-linkedin-in"></i></a>
<a href="https://twitter.com/username" class="social-icon"><i class="fa-brands fa-twitter"></i></a>
<a href="https://instagram.com/username" class="social-icon"><i class="fa-brands fa-instagram"></i></a>
```

---

## 📬 Setting Formulir Kontak (Supaya Pesan Masuk ke Email Kamu)

Website ini frontend-only, jadi butuh layanan Formspree (gratis) agar pesan bisa dikirim ke email.

### Langkah 1 — Daftar Formspree
Daftar di https://formspree.io (gratis, pakai email kamu).

### Langkah 2 — Buat Form Baru
Login → klik "+ New Form" → isi nama → klik Create Form.
Kamu dapat Endpoint URL seperti: https://formspree.io/f/xyzabc123

### Langkah 3 — Pasang di index.html
Cari tag form kontak lalu tambahkan action dan method:

```html
<!-- SEBELUM -->
<form id="contact-form" class="contact-form">

<!-- SESUDAH -->
<form id="contact-form" class="contact-form"
      action="https://formspree.io/f/xyzabc123"
      method="POST">
```

### Langkah 4 — Update script.js
Cari bagian `contactForm.addEventListener('submit')` dan ganti isinya:

```javascript
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const response = await fetch(contactForm.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
        successModal.classList.add('open');
        contactForm.reset();
    } else {
        alert('Gagal mengirim pesan. Coba lagi nanti.');
    }
});
```

### Langkah 5 — Test
Isi form dan submit. Pesan masuk ke email yang didaftarkan di Formspree.

> Akun gratis Formspree: 50 kiriman/bulan. Cukup untuk portofolio pribadi!

---

## 🌙 Dark Mode & Light Mode

Tombol toggle ada di pojok kanan Navbar (ikon bulan/matahari).
- Pilihan tersimpan otomatis di browser (localStorage)
- Saat dibuka ulang, tema terakhir langsung aktif tanpa kedip (anti-FOUC)

Untuk ubah warna tema, edit bagian di style.css:

```css
[data-theme="dark"] {
    --bg-dark: #0f1115;
    --text-primary: #ffffff;
    --grad-primary: linear-gradient(135deg, #f4f4f5 0%, #a1a1aa 100%);
}

[data-theme="light"] {
    --bg-dark: #f4f4f5;
    --text-primary: #09090b;
    --grad-primary: linear-gradient(135deg, #18181b 0%, #52525b 100%);
}
```

---

## 🚀 Cara Menjalankan Lokal & Tunneling

### Dev Server + Tunnel Sekaligus (Rekomendasi)

```bash
cd /home/agung/portfolio-glassmorphism
./start-dev.sh
```

Script ini otomatis:
1. Bersihkan port 8000
2. Nyalakan live-server (auto-reload saat simpan file)
3. Buat tunnel publik via serveo.net
4. Tampilkan URL publik yang bisa diakses siapapun

Tekan Ctrl+C untuk mematikan semuanya.

### Hanya Server Lokal

```bash
# Akses di laptop: http://localhost:8000
# Akses dari HP (WiFi sama): http://192.168.1.4:8000
python3 -m http.server 8000
```

---

## 🌐 Cara Deploy Gratis ke Internet

### Opsi A: Netlify (Paling Mudah — Drag & Drop)
1. Buka https://netlify.com dan login
2. Drag-and-drop seluruh folder portfolio-glassmorphism ke dashboard
3. Website langsung online!

### Opsi B: Vercel
```bash
npm install -g vercel
vercel
```

### Opsi C: GitHub Pages
1. Push folder ini ke repo GitHub
2. Settings → Pages → Source: branch main
3. Online di https://username.github.io/nama-repo

---

## 📝 Catatan

- Seluruh interaktivitas menggunakan **Vanilla JavaScript** (tanpa framework)
- Seluruh styling menggunakan **Vanilla CSS** dengan CSS Variables
- Tidak memerlukan build tools atau npm untuk menjalankan
