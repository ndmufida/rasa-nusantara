# Rasa Nusantara — Situs UMKM Fiktif

Situs web untuk **Rasa Nusantara**, sebuah UMKM kuliner **fiktif** yang dibuat untuk keperluan
proyek akademik. Seluruh data usaha (nama, menu, harga, alamat, nomor WhatsApp, jam operasional)
adalah contoh. Foto yang digunakan hanyalah ilustrasi dari Pexels.

Dibangun dengan React 19, Vite 7, dan Tailwind CSS 4. Hasil build berupa satu berkas
`dist/index.html` (gaya, skrip, dan gambar sudah disisipkan ke dalamnya).

## Palet dan tipografi

- **Charcoal** (`charcoal-50` … `charcoal-950`) sebagai warna utama teks dan latar gelap.
- **Warm beige** (`sand-50` … `sand-700`) sebagai latar hangat dan aksen.
- Judul memakai **Fraunces**, teks isi memakai **Plus Jakarta Sans**.

## Halaman

Navigasi memakai rute berbasis hash agar situs tetap berfungsi saat dibuka sebagai berkas tunggal.

| Halaman | Rute | Isi |
| --- | --- | --- |
| Beranda | `#/` | Hero, empat menu unggulan, cara pesan, ringkasan tentang, ajakan memesan |
| Tentang Kami | `#/tentang` | Pernyataan UMKM fiktif, prinsip, ruang lingkup proyek |
| Menu | `#/menu` | Katalog 8 produk dengan filter kategori Nasi / Camilan / Minuman |
| Galeri | `#/galeri` | 14 foto ilustrasi dengan filter kategori dan pratinjau (lightbox) |
| Lokasi | `#/lokasi` | Alamat contoh, jam operasional, pengantaran, peta ilustrasi |
| Kontak | `#/kontak` | Informasi kontak, formulir pesan WhatsApp, tanya jawab |
| Pemesanan | `#/pesan` | Keranjang, data pemesan, metode ambil/diantar, ringkasan, pesan WhatsApp |

## Katalog (tepat 8 menu)

| Menu | Kategori | Harga | Satuan |
| --- | --- | --- | --- |
| Nasi Ayam Bakar | Nasi | Rp 22.000 | porsi |
| Nasi Rendang Sapi | Nasi | Rp 28.000 | porsi |
| Nasi Ayam Geprek | Nasi | Rp 20.000 | porsi |
| Nasi Liwet Sunda | Nasi | Rp 24.000 | porsi |
| Pastel Goreng | Camilan | Rp 4.000 | pcs |
| Klepon | Camilan | Rp 15.000 | kotak (isi 10) |
| Es Cendol | Minuman | Rp 8.000 | gelas |
| Es Teh Manis | Minuman | Rp 5.000 | gelas |

## Fungsi pemesanan

- Menambah produk ke keranjang dari katalog maupun beranda.
- Mengubah jumlah lewat stepper di kartu produk, laci keranjang, dan ringkasan pesanan
  (batas 20 per menu).
- Keranjang disimpan di `localStorage` dengan kunci `rasa-nusantara:keranjang:v1`.
- Subtotal, ongkos kirim (Rp 7.000 untuk radius 5 km), dan total dihitung otomatis.
- Validasi nama, nomor WhatsApp Indonesia (dinormalkan ke `628xxxxxxxxx`), alamat pengiriman,
  dan pesan kontak.
- Pilihan **Ambil sendiri** atau **Diantar**; kolom alamat hanya muncul untuk pengantaran.
- Pesan pesanan disusun otomatis (rincian item, subtotal, ongkos kirim, total, data pemesan,
  alamat/catatan) lalu dibuka melalui `https://wa.me/<nomor>?text=...`.

Yang sengaja **tidak** disertakan: akun/login, pendaftaran, pembayaran daring, ulasan pelanggan,
statistik usaha yang tidak terverifikasi, dan riwayat usaha yang direkayasa (termasuk tahun
pendirian).

## Mengubah data contoh

Semua data usaha terpusat di `src/data/site.ts`:

- `SITE.whatsapp.e164` dan `SITE.whatsapp.display` — nomor WhatsApp tujuan pesanan.
- `SITE.address` dan `SITE.mapsQuery` — alamat serta kueri Google Maps.
- `SITE.hours` — jam operasional.
- `SITE.delivery.fee` dan `SITE.delivery.radiusKm` — aturan pengantaran.

Katalog dan harga ada di `src/data/products.ts`.

## Menjalankan

```bash
npm install
npm run dev      # pengembangan
npm run build    # menghasilkan dist/index.html
npm run preview  # melayani hasil build
```

## Pengujian asap

`scripts/smoke.mjs` menjalankan aplikasi React yang sebenarnya di dalam jsdom (melalui esbuild),
lalu memeriksa perutean, filter katalog, keranjang, validasi formulir, perhitungan total,
penyusunan pesan WhatsApp, lightbox galeri, dan tidak adanya kesalahan runtime.

```bash
node scripts/smoke.mjs
```

## Struktur

```
src/
  App.tsx              kerangka situs, perutean, judul dokumen
  components/          Header, Footer, CartDrawer, CartToast, MobileCartBar, ProductCard,
                       QuantityStepper, Field, Button, Logo, PageHeader, Reveal, Icons
  pages/               Home, About, Products, Gallery, Location, Contact, Order
  data/                products.ts (katalog), site.ts (data usaha contoh, FAQ, langkah)
  lib/                 router.tsx (hash router), format.ts (Rupiah, validasi, pesan WhatsApp),
                       hooks.ts (kunci gulir, tombol, focus trap)
  store/cart.tsx       status keranjang + penyimpanan lokal
  assets/              foto ilustrasi yang sudah dioptimalkan
scripts/               uji asap jsdom
```

## Sumber foto (ilustrasi)

Semua foto berasal dari [Pexels](https://www.pexels.com), dipotong ke rasio 4:3 dan diberi
penyesuaian warna hangat agar selaras dengan palet situs. Foto hanya berfungsi sebagai ilustrasi
hidangan, bukan dokumentasi usaha nyata.

| Berkas di `src/assets` | ID Pexels | Fotografer |
| --- | --- | --- |
| `products/nasi-ayam-bakar.jpg` | 14098784 | Mufid Majnun |
| `products/nasi-rendang-sapi.jpg` | 37081040 | Teguh S |
| `products/nasi-ayam-geprek.jpg` | 37320395 | Umar ben |
| `products/nasi-liwet-sunda.jpg` | 37211440 | kevin yung |
| `products/pastel-goreng.jpg` | 5881018 | Kent Ng |
| `products/klepon.jpg` | 7429251 | Meggy Kadam Aryanto |
| `products/es-cendol.jpg` | 37134545 | fey wardhani |
| `products/es-teh-manis.jpg` | 37079584 | Wahyu Prabowo |
| `photos/hero-spread.jpg` | 37106136 | David Tumpal |
| `photos/about-kitchen.jpg` | 15650130 | Nam Quân Nguyễn |
| `photos/about-spread.jpg` | 37062602 | kandhi bharata |
| `photos/gal-rendang.jpg` | 37080534 | Wahyu Prabowo |
| `photos/gal-liwet.jpg` | 37211462 | kevin yung |
| `photos/gal-klepon.jpg` | 35685622 | Henny Wiyanti |
| `photos/gal-cendol.jpg` | 37240946 | Sokat Rachman |
| `photos/gal-teh.jpg` | 37220295 | Tiya Nh |

Tautan sumber: `https://www.pexels.com/photo/<ID>/`.
