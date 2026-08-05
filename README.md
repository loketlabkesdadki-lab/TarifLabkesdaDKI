# Portal Tarif Labkesda DKI Jakarta

Aplikasi web interaktif untuk menampilkan dan mencari tarif layanan Laboratorium Kesehatan Daerah DKI Jakarta.

## 🌟 Fitur

- **Pencarian Real-time**: Cari layanan berdasarkan nama atau parameter
- **Filter Departemen**: Filter tarif menurut departemen/kategori layanan
- **Sortir Tabel**: Klik header kolom untuk mengurutkan data
- **Download CSV**: Ekspor data tarif dalam format CSV
- **Responsive Design**: Tampilan optimal di desktop, tablet, dan mobile
- **UI Modern**: Desain profesional dengan gradien dan animasi

## 📋 Kategori Departemen

- **BTX** - Benzena dan Bahan Beracun Serupa
- **Doping** - Pemeriksaan Doping
- **Epidemiologi** - Penyakit Menular dan Serologi
- **Halal** - Sertifikasi Halal
- **Kimia Air** - Analisis Kualitas Air
- **Kosmetik** - Pemeriksaan Produk Kosmetik
- **Logam** - Analisis Logam Berat
- **Mikrobiologi** - Pemeriksaan Mikrobiologi
- **Napza Kualitatif** - Deteksi Narkoba
- **Napza Kuantitatif** - Penetapan Kadar Narkoba
- **Obat** - Analisis Obat-obatan
- **OMM** - Obat dan Makanan
- **Penelitian** - Layanan Penelitian

## 🚀 Cara Menggunakan

### Untuk Pengguna:

1. Buka halaman portal di browser
2. Gunakan kolom pencarian untuk menemukan layanan tertentu
3. Klik departemen di menu navigasi untuk filter
4. Klik header kolom untuk mengurutkan data
5. Gunakan tombol "Download CSV" untuk mengekspor data

### Untuk Developer:

1. Clone repository ini
2. Struktur file:
   ```
   ├── index.html      # File HTML utama
   ├── style.css       # Styling CSS
   ├── script.js       # Logika JavaScript
   ├── data.json       # Data tarif dalam format JSON
   ├── logo.png        # Logo Labkesda (opsional)
   └── README.md       # Dokumentasi
   ```

3. Update file `data.json` dengan data terbaru
4. Ganti `logo.png` dengan logo resmi Labkesda

## 📝 Format Data JSON

Struktur file `data.json`:

```json
{
  "title": "TARIF PELAYANAN LABORATORIUM KESEHATAN DAERAH",
  "lastUpdated": "2026-08-05",
  "services": [
    {
      "nomor": 1,
      "parameter": "Nama Layanan",
      "departemen": "Kategori",
      "pribadi": 300000,
      "swasta": 325000
    }
  ]
}
```

## 🎨 Customization

### Mengubah Warna:

Ubah variabel CSS di bagian `:root` dalam `style.css`:

```css
:root {
    --primary-color: #2c5aa0;      /* Warna biru utama */
    --secondary-color: #1a3a70;    /* Warna biru gelap */
    --accent-color: #e74c3c;       /* Warna merah */
}
```

### Menambah Departemen:

1. Tambahkan layanan baru di `data.json`
2. Tambahkan link di navbar di `index.html`:
   ```html
   <li><a href="#" class="nav-link" onclick="filterByDepartment('Nama Departemen')">Nama Departemen</a></li>
   ```

## 📱 Kompatibilitas Browser

- Chrome (terbaru)
- Firefox (terbaru)
- Safari (terbaru)
- Edge (terbaru)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Teknologi

- HTML5
- CSS3 (Flexbox, Grid, Media Queries)
- Vanilla JavaScript (ES6+)
- JSON untuk penyimpanan data

## 📄 Lisensi

Data dan konten milik Laboratorium Kesehatan Daerah DKI Jakarta.

## 📞 Kontak

Untuk informasi lebih lanjut tentang tarif dan layanan, hubungi:
- **Labkesda DKI Jakarta**
- Email: [email]
- Telepon: [nomor telepon]

## 📅 Riwayat Versi

### v1.0 (2026-08-05)
- Rilis awal portal
- Fitur pencarian dan filter
- Download CSV
- Responsive design

---

**Catatan**: Data tarif dapat berubah sewaktu-waktu. Silakan periksa data terbaru di portal ini atau hubungi Labkesda DKI Jakarta untuk konfirmasi.
