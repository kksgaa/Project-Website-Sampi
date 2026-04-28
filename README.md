# Bukit Sampi - Website Wisata Alam Kalimantan Timur

Website resmi destinasi wisata **Bukit Sampi**, sebuah platform informatif untuk memperkenalkan keindahan alam Kalimantan Timur dengan pemandangan lautan awan dan sunrise yang spektakuler dari ketinggian 441 mdpl.

![Bukit Sampi](img/hero-background.jpg)

---

## Deskripsi Project

Bukit Sampi adalah website wisata alam yang dirancang untuk memberikan informasi lengkap kepada calon pengunjung tentang destinasi wisata pendakian di Kalimantan Timur. Website ini menampilkan informasi praktis, galeri foto, ulasan pengunjung, dan cara menghubungi pengelola.

### Tujuan Project
- Memperkenalkan Bukit Sampi sebagai destinasi wisata alam
- Memberikan informasi lengkap tentang jalur pendakian, fasilitas, dan tips
- Menyediakan platform untuk berbagi pengalaman pengunjung
- Memudahkan calon pengunjung untuk mendapatkan informasi dan kontak

---

## Fitur Utama

### 1. **Homepage (Beranda)** 
- Hero section dengan background image menarik
- Quick info cards (ketinggian, durasi, kesulitan)
- Section "Mengapa Bukit Sampi" dengan foto dan deskripsi
- Preview galeri foto
- Call-to-action section

### 2. **Halaman Tentang** 
- Informasi lengkap tentang Bukit Sampi
- FAQ Accordion dengan jQuery-UI
- Informasi praktis (lokasi, akses, tiket, fasilitas)
- Tips pendakian
- Yang perlu dibawa saat mendaki

### 3. **Halaman Ulasan** 
- Rating dan statistik ulasan
- Daftar ulasan pengunjung
- Review cards dengan foto
- Sistem siap integrasi dengan database

### 4. **Halaman Kontak** 
- Form kontak (tanpa email, sesuai request)
- Informasi kontak lengkap (telepon, WhatsApp, lokasi)
- Social media links
- Map placeholder (siap untuk integrasi peta)

---

## Teknologi yang Digunakan

### Frontend
- **HTML5** - Struktur website
- **CSS3** - Styling dan layout
  - CSS Grid & Flexbox untuk responsive layout
  - Custom animations dan transitions
  - Gradient backgrounds
- **JavaScript (jQuery)** - Interaktivitas
  - jQuery 3.6.0
  - jQuery UI 1.13.2 (Dialog, Accordion)
  - DOM manipulation
  - Event handling
  - LocalStorage API

### Libraries & Frameworks
- **jQuery** - JavaScript library
- **jQuery UI** - UI components (Dialog, Accordion)
- **Google Fonts** - Poppins & Playfair Display

### Backend (Ready for Integration)
- Siap integrasi dengan:
  - PHP + MySQL
  - Node.js + MongoDB
  - Firebase
  - Atau backend lainnya

---

## Struktur Folder

```
bukit-sampi/
│
├── index.html              # Homepage
├── tentang.html           # Halaman Tentang
├── review.html            # Halaman Ulasan
├── kontak.html            # Halaman Kontak
│
├── style.css              # Main stylesheet
├── script.js              # JavaScript utama
│
├── img/                   # Folder gambar
│   ├── hero-background.jpg
│   ├── poto1.jpg
│   ├── poto2.jpg
│   ├── poto3.jpg
│   ├── poto4.jpg
│   ├── poto5.jpg
│   ├── poto6.jpg
│   └── d.jpg             # Avatar default
│
└── README.md             # Dokumentasi project
```

---

## Cara Instalasi & Menjalankan

### Method 1: Langsung di Browser (Recommended)
1. **Download/Clone repository**
   ```bash
   git clone https://github.com/kksgaa/Project-Website-Sampi.git
   cd Project-Website-Sampi
   ```

2. **Buka file `index.html` di browser**
   - Klik kanan pada `index.html`
   - Pilih "Open with Browser" atau drag ke browser

3. **Website siap digunakan!** 

### Method 2: Menggunakan Live Server (untuk Development)
1. **Install Live Server** (jika menggunakan VS Code)
   - Install extension "Live Server" di VS Code

2. **Jalankan Live Server**
   - Klik kanan pada `index.html`
   - Pilih "Open with Live Server"

3. **Website akan terbuka di** `http://localhost:5500`

### Method 3: Hosting Online
Website ini siap untuk di-hosting di:
- **GitHub Pages** (gratis)
- **Netlify** (gratis)
- **Vercel** (gratis)
- **Hosting berbayar** (Niagahoster, Hostinger, dll)

---

## 📸 Screenshot

### Homepage
<img width="1898" height="960" alt="image" src="https://github.com/user-attachments/assets/666c7fcf-8e07-4619-94fe-83beaada3e79" />

### Halaman Tentang
<img width="1896" height="962" alt="image" src="https://github.com/user-attachments/assets/24818e5f-ce6e-4f89-af0d-089071eafaa4" />

### Halaman Ulasan
<img width="1896" height="958" alt="image" src="https://github.com/user-attachments/assets/8b629048-ddca-409f-9b15-9c298b957d79" />

### Halaman Kontak
<img width="1894" height="950" alt="image" src="https://github.com/user-attachments/assets/ff6f7e8d-de24-4e63-ae24-77de498e8119" />

---

## Customization Guide

### Mengubah Warna Tema
Edit di `style.css`:
```css
/* Primary Color: Hijau Bukit Sampi */
#2d5016  →  Ganti dengan warna pilihan Anda
#4a7c59  →  Ganti dengan warna pilihan Anda
```

### Mengganti Background Image
Replace file di folder `img/`:
- `hero-background.jpg` - Background homepage
- `poto1.jpg` - `poto6.jpg` - Foto galeri

### Mengubah Informasi Kontak
Edit di `kontak.html`:
```html
<p>📞 +62 812 3456 7890</p>  <!-- Ganti nomor telepon -->
<p>💬 +62 812 3456 7890</p>  <!-- Ganti WhatsApp -->
```

### Menambah/Mengurangi FAQ
Edit di `tentang.html` bagian `#info-accordion`:
```html
<h3>Pertanyaan Baru</h3>
<div>
    <p>Jawaban pertanyaan...</p>
</div>
```

---

## Troubleshooting

### 1. jQuery tidak berfungsi
**Solusi:** Pastikan koneksi internet aktif (jQuery loaded via CDN)
```html
<!-- Check console untuk error -->
<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
```

### 2. Gambar tidak muncul
**Solusi:** 
- Pastikan path gambar benar: `img/nama-file.jpg`
- Check case-sensitive: `poto1.jpg` vs `Poto1.jpg`

### 3. Ulasan tidak tersimpan
**Solusi:**
- Check LocalStorage di browser (F12 > Application > Local Storage)
- Clear cache jika perlu
- Untuk production, gunakan database

---

## Developer

**Muhammad Fakhri Al-Kautsar**
- Program Studi: Sistem Informasi
- Universitas Mulawarman

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2025 Muhammad Fakhri Alkautsar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## Credits & References

- **Website Reference:** [Trails of Ceylon](https://trailsofceylon.org/)
- **Icons:** Emoji icons (native)
- **Fonts:** Google Fonts (Poppins, Playfair Display)
- **jQuery:** [jQuery.com](https://jquery.com)
- **jQuery UI:** [jQueryUI.com](https://jqueryui.com)
- **Images:** Koleksi pribadi Bukit Sampi

---


**Made with ❤️ for Bukit Sampi - Kalimantan Timur**

---

*Last Updated: April 2025*
