# Bubuk Kedelai Ibu Rizal — Website Promosi

Website statis satu halaman (one-page) untuk memperkenalkan dan mempromosikan **Bubuk Kedelai Ibu Rizal**. Dibangun tanpa backend, tanpa proses build, dan siap di-hosting di GitHub Pages.

> **Status konten:** Nama produk, nomor telepon, dan WhatsApp sudah diisi. Ukuran kemasan, harga, logo final, serta detail sertifikasi masih perlu dilengkapi. Lihat bagian [Informasi yang perlu dilengkapi](#informasi-yang-perlu-dilengkapi) sebelum mempublikasikan situs.

> **Perhatian foto hero:** label pada foto menyebut “ORGANIC”. Klaim tersebut belum tentu memiliki sertifikasi resmi. Lengkapi bukti sertifikasi, sesuaikan label, atau ganti foto sebelum publikasi.

---

## 1. Ringkasan

| Item | Keterangan |
| --- | --- |
| Jenis proyek | Website statis promosi produk (one-page) |
| Teknologi | HTML5, CSS3, JavaScript (vanilla), SVG |
| Dependensi | Hanya Google Fonts (dapat diganti font lokal) |
| Build step | Tidak ada — cukup buka `index.html` |
| Hosting | GitHub Pages, Netlify, Vercel, atau hosting statis apa pun |
| Repositori | [Yohan23-spec/bubuk-kedelai](https://github.com/Yohan23-spec/bubuk-kedelai) (public) |
| Bahasa | Indonesia |

---

## 2. Konsep desain

**Arah visual:** *editorial-organic* — hangat, tenang, dan terasa premium tanpa berlebihan. Dipadukan antara fotografi bahan alami, tipografi serif ekspresif, dan ruang kosong yang lapang.

**Palet warna (design token di `css/style.css`)**

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `--cream` | `#faf5ea` | Latar utama (soybean cream) |
| `--cream-2` | `#f3ebda` | Latar section alternatif |
| `--green-900` | `#1e2a1c` | Section gelap, teks utama di latar terang |
| `--green-700` | `#354428` | Aksen hijau, hover state |
| `--olive` | `#5f6d44` | Eyebrow, ikon, aksen |
| `--gold` | `#c09a5b` | Aksen hangat, garis kutipan |
| `--brown` | `#7a5a3f` | Nuansa tanah |
| `--ink` | `#1a2117` | Teks utama |

Kontras teks utama terhadap latar krem berada di atas ambang WCAG AA untuk teks normal.

**Tipografi**

- **Fraunces** (serif variabel) — headline, kutipan, angka dekoratif. Memberi karakter organik dan premium.
- **Plus Jakarta Sans** — body text, navigasi, label. Bersih dan mudah dibaca.
- Skala font memakai `clamp()` sehingga menyesuaikan secara mulus dari layar kecil ke besar.

**Sistem layout**

- Container maksimum `1180px` (varian lebar `1360px`).
- Grid 12 kolom secara konseptual; section memakai grid 2 kolom, bento 6 kolom, dan asymetric editorial layout.
- Section bergantian antara krem, krem tua, hijau gelap, dan band CTA agar ritme visual tidak monoton.
- Setiap section punya komposisi berbeda: hero asimetris, about dengan gambar bertumpuk, benefits bento, showcase gelap dengan packshot, why-choose sticky, serving timeline, galeri mosaik.

**Interaksi**

- Header menyusut saat scroll.
- Smooth scroll dengan offset header.
- Scroll reveal halus (`IntersectionObserver`).
- Hover state pada kartu, tombol, galeri, dan tautan.
- Menu mobile full-screen dengan animasi clip-path dan focus trap.
- Lightbox galeri dengan navigasi keyboard, swipe, dan focus management.
- Pemilih ukuran produk (contoh) yang memperbarui label harga.
- Formulir kontak yang menyusun pesan lalu membuka WhatsApp.
- Semua animasi dinonaktifkan otomatis saat `prefers-reduced-motion: reduce`.

---

## 3. Struktur direktori

```
bubuk kedelai/
├── index.html
├── README.md
├── .gitignore
├── .nojekyll
├── robots.txt
├── sitemap.xml
├── 404.html
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       ├── hero-ibu-rizal.jpg      # foto hero hasil optimasi
│       ├── hero.png                # sumber foto dari pemilik usaha
│       ├── about-soy-milk.jpg
│       ├── soybean-powder.jpg
│       ├── soybean-field.jpg
│       ├── soybeans-closeup.jpg
│       ├── soybeans-jar.jpg
│       ├── soybean-macro.jpg
│       ├── soybean-sack.jpg
│       ├── gallery-overhead.jpg
│       ├── milk-pour.jpg
│       ├── serving-cup.jpg
│       ├── step-1.jpg
│       ├── step-2.jpg
│       ├── step-3.jpg
│       ├── og-image.jpg
│       ├── product-pouch.svg
│       └── CREDITS.md
├── css/
│   ├── style.css
│   └── responsive.css
└── js/
    └── main.js
```

---

## 4. Menjalankan secara lokal

**Cara paling sederhana:** klik dua kali `index.html` — seluruh halaman langsung berjalan tanpa server.

Jika ingin memeriksa perilaku yang sama seperti di hosting, jalankan server statis lokal:

```bash
# Python 3
python -m http.server 8080

# atau Node.js
npx serve .
```

Lalu buka `http://localhost:8080`.

> Catatan: formulir kontak menyusun pesan lalu membukanya di WhatsApp. Tidak ada data yang dikirim ke server.

---

## 5. Deployment ke GitHub Pages

Repositori proyek: **<https://github.com/Yohan23-spec/bubuk-kedelai>** (public). URL situs yang dikonfigurasi: **<https://yohan23-spec.github.io/bubuk-kedelai/>**.

### Opsi A — Repository project (URL `username.github.io/nama-repo/`)

1. Buat repository baru di GitHub, misalnya `bubuk-kedelai`.
2. Dari folder proyek:
   ```bash
   git init
   git add .
   git commit -m "Website promosi bubuk kedelai"
   git branch -M main
   git remote add origin https://github.com/USERNAME/bubuk-kedelai.git
   git push -u origin main
   ```
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main`, folder `/ (root)`, lalu **Save**.
6. Situs tersedia di `https://USERNAME.github.io/bubuk-kedelai/`.

Seluruh aset halaman utama memakai **path relatif** (`assets/...`, `css/...`, `js/...`), sehingga tetap bekerja baik di root domain maupun di sub-path repository. Satu-satunya pengecualian adalah `404.html`, yang memakai `<base href="/bubuk-kedelai/">` agar aset tetap termuat saat halaman 404 ditampilkan pada URL yang salah.

### Opsi B — User/organization site (URL `username.github.io`)

Ulangi langkah di atas dengan nama repository `USERNAME.github.io`. Situs akan tersedia di root domain.

> File `.nojekyll` sudah disertakan agar GitHub Pages menyajikan seluruh folder apa adanya tanpa pemrosesan Jekyll.

### Mengaktifkan GitHub Pages

Jika kode sudah ada di repository `Yohan23-spec/bubuk-kedelai`:

1. Buka **Settings → Pages**.
2. Pada **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih branch `main`, folder `/ (root)`, lalu **Save**.
4. Situs tersedia di `https://yohan23-spec.github.io/bubuk-kedelai/` setelah proses deploy selesai.

Canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD, `robots.txt`, dan `sitemap.xml` sudah memakai URL tersebut. Jika nama akun atau repository berubah, perbarui semua URL itu serta `<base>` di `404.html`.

---

## 6. Fitur yang tersedia

- [x] Navigasi sticky dengan state scroll dan indikator section aktif.
- [x] Menu mobile layar penuh + focus trap + tombol Escape.
- [x] Hero dengan komposisi asimetris, stempel berputar, dan floating card.
- [x] Marquee berjalan (berhenti saat hover, nonaktif saat reduced motion).
- [x] Section About dengan kolase gambar dan tiga pilar produk.
- [x] Benefits dalam layout bento dengan gambar pendukung.
- [x] Product showcase gelap + ilustrasi kemasan SVG + pemilih ukuran.
- [x] Section Why Choose dengan kolom sticky.
- [x] Panduan penyajian tiga langkah.
- [x] Galeri mosaik + lightbox (keyboard, swipe, tombol).
- [x] CTA band dan section kontak.
- [x] Formulir kontak WhatsApp dengan validasi dasar dan pesan terisi otomatis.
- [x] Nomor telepon dan WhatsApp aktif di section kontak serta footer.
- [x] Footer lengkap dengan tautan navigasi dan copyright dinamis.
- [x] Responsive untuk desktop, laptop, tablet, dan ponsel.
- [x] Dukungan `prefers-reduced-motion`, `forced-colors`, dan gaya cetak.
- [x] SEO dasar: meta title/description, Open Graph, Twitter Card, JSON-LD, favicon, `robots.txt`, `sitemap.xml`.
- [x] Semantic HTML, alt text, skip link, focus-visible, dan label form.

---

## 7. Hasil pengujian

Pengujian utama dilakukan dengan Chromium melalui Playwright pada 14 lebar layar (320–1920 px) setelah pembaruan identitas dan kontak, ditambah pemeriksaan manual. Uji tanpa JavaScript dan `file://` mengacu pada pengujian struktur yang sama karena seluruh path aset tetap relatif.

| Area | Hasil |
| --- | --- |
| Console errors | 0 error JavaScript saat halaman dimuat dan saat interaksi diuji |
| Broken image / link | Tidak ditemukan. 19 gambar termuat (semua aset lokal) ditambah wadah lightbox yang diisi saat dibuka; seluruh tautan anchor dan tautan kontak valid, tidak ada `src` kosong |
| Foto hero | `hero-ibu-rizal.jpg` tampil 1000×1333 px (212 KB, hasil optimasi dari `hero.png` 2,2 MB); alt text sesuai foto |
| Kontak | `tel:+6281931458545` dan `https://wa.me/6281931458545` terpasang di section kontak dan footer; tidak ada lagi tautan `mailto:` |
| Horizontal overflow | Tidak ada pada 320, 360, 375, 414, 480, 640, 768, 900, 1024, 1180, 1280, 1440, 1600, dan 1920 px |
| Menu mobile | Buka/tutup, focus trap (Tab/Shift+Tab), Escape, pengembalian fokus, dan penutupan otomatis saat resize berfungsi |
| Lightbox | Tombol prev/next, panah keyboard, Escape, swipe kiri/kanan, dan pengembalian fokus berfungsi |
| Form | Validasi field kosong memfokuskan field pertama; status sukses tampil dan tautan `wa.me/6281931458545` dengan pesan terisi tersusun. Pembukaan WhatsApp bergantung pada aplikasi/perangkat |
| Reduced motion | 52 elemen reveal langsung tampil; animasi marquee dan hero menjadi `none` |
| Tanpa JavaScript | Seluruh konten dan 52 elemen reveal tetap terlihat; tautan anchor tetap berfungsi. Menu mobile memerlukan JavaScript |
| Aksesibilitas | Skip link, landmark, heading berurutan, alt text, label form, `aria-*`, dan kontras teks utama; tidak ada ID ganda |
| File lokal (`file://`) | Uji `file://` sebelumnya berjalan. Setelah pembaruan, seluruh 24 referensi aset lokal pada `index.html` tersedia dan tidak ada path absolut |
| Halaman 404 | Tampil benar dengan nama “Bubuk Kedelai Ibu Rizal”, aset termuat, dan tautan kembali ke beranda berfungsi; `<base>` disiapkan untuk path proyek GitHub Pages |
| GitHub Pages | Kode sudah di-push ke `main` di <https://github.com/Yohan23-spec/bubuk-kedelai>. GitHub Pages **belum diaktifkan**, sehingga situs belum diuji di domain produksi |

> Catatan: pengujian visual dan interaksi di atas dilakukan pada Chromium. Firefox dan Safari belum diuji secara manual; disarankan pemeriksaan singkat sebelum publikasi. Pengujian kontras otomatis sempat menandai teks di atas foto, tetapi pemeriksaan manual menunjukkan teks tersebut memakai overlay gelap dan tetap terbaca.

*(Perbarui tabel ini bila Anda mengubah konten atau menambah section.)*

---

## 8. Informasi yang perlu dilengkapi

Cari penanda **`TODO-KONTEN`** pada komentar di `index.html` (jika ada) dan gunakan daftar berikut:

1. **Logo dan identitas merek** — nama produk sudah diisi “Bubuk Kedelai Ibu Rizal”. Logo final belum tersedia; mark daun, favicon, dan ilustrasi kemasan masih desain kerja dan perlu dikonfirmasi.
2. **Identitas bisnis** — nama badan usaha, alamat, dan jam operasional belum dicantumkan.
3. **Kontak** — telepon dan WhatsApp `+62 819-3145-8545` sudah aktif. Email belum tersedia, sehingga formulir diarahkan ke WhatsApp; tautan media sosial juga belum dicantumkan.
4. **Ukuran dan harga** — varian `250 g` dan `500 g` masih contoh; harga sengaja tidak dicantumkan.
5. **Informasi gizi dan sertifikasi** — tabel gizi, nomor izin edar, serta sertifikasi (termasuk klaim “ORGANIC” pada label foto hero) belum tersedia. Halaman tidak memuat klaim kesehatan atau angka gizi.
6. **Foto produk** — foto hero adalah foto produk dari pemilik usaha; foto about, galeri, dan penyajian masih ilustratif. Ganti dengan foto asli bila tersedia, lalu perbarui alt text.
7. **Ilustrasi kemasan** — `assets/images/product-pouch.svg` adalah mockup ilustratif, bukan desain final.
8. **Instruksi penyajian resmi** — takaran dan waktu pada section penyajian masih ilustrasi.
9. **URL domain** — perbarui canonical, Open Graph, Twitter, JSON-LD, dan sitemap.
10. **Kebijakan privasi** — belum diperlukan selama situs tidak mengirim data ke server; formulir hanya membuka WhatsApp.

### Yang harus diperbarui setelah data asli tersedia

- Catatan “ukuran contoh” pada tombol varian.
- Baris `footer__note` tentang ukuran dan harga contoh.
- Catatan “semua foto bersifat ilustratif” setelah seluruh foto produk diganti.
- Label “Ilustrasi kemasan” setelah foto kemasan resmi tersedia.
- Label “ORGANIC” pada foto hero setelah sertifikasi dikonfirmasi atau foto diganti.
- `assets/images/og-image.jpg` bila foto hero diganti, agar pratinjau media sosial tetap sesuai.

---

## 9. Kredit aset

Foto hero dan gambar pratinjau media sosial (`og-image.jpg`) berasal dari foto produk yang disediakan pemilik usaha. Foto ilustratif lainnya berasal dari **Pexels** (Pexels License) dan **Wikimedia Commons** (CC0/CC BY 2.0). Detail per file ada di [`assets/images/CREDITS.md`](assets/images/CREDITS.md).

Ikon dibuat khusus sebagai SVG inline. Ilustrasi kemasan dan favicon adalah karya orisinal untuk proyek ini.

---

## 10. Catatan teknis

- **Tanpa build step.** Tidak ada npm, bundler, atau transpiler.
- **Tanpa backend.** Formulir hanya menyusun pesan dan membuka WhatsApp (`wa.me`).
- **Font.** Google Fonts dimuat via CDN. Untuk performa/privasi maksimal, unduh font ke `assets/fonts/` dan ganti tag `<link>` dengan `@font-face`.
- **Gambar.** Foto hero dioptimalkan dari `hero.png` (1086×1448, 2,2 MB) menjadi `hero-ibu-rizal.jpg` (1000×1333, 212 KB, kualitas 85). Foto ilustratif lain memakai JPEG kualitas ~82 dengan dimensi menyesuaikan layout. `loading="lazy"` dipakai untuk gambar di bawah fold; hero memakai `fetchpriority="high"`.
- **Kompatibilitas.** Chrome, Edge, Firefox, Safari (2 versi terakhir). Fitur `backdrop-filter` dan `clip-path` memiliki fallback visual yang wajar.

---

## 11. Lisensi

Kode proyek ini bebas digunakan dan dimodifikasi untuk kebutuhan pemilik usaha. Aset pihak ketiga mengikuti lisensi masing-masing seperti tercantum pada `assets/images/CREDITS.md`.
