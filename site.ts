/**
 * Data situs Rasa Nusantara.
 *
 * Rasa Nusantara adalah UMKM FIKTIF yang dibuat untuk keperluan proyek akademik.
 * Seluruh data usaha di bawah ini (nomor WhatsApp, alamat, jam operasional) adalah
 * contoh. Ganti nilainya bila proyek ini kelak dipakai untuk usaha nyata.
 */
export const SITE = {
  name: "Rasa Nusantara",
  tagline: "Masakan Rumahan Nusantara",
  description:
    "Delapan menu rumahan pilihan, dari nasi ayam bakar hingga es cendol. Dipesan mudah melalui WhatsApp.",
  whatsapp: {
    /** Nomor contoh dalam format internasional tanpa tanda "+". */
    e164: "6281234567890",
    display: "+62 812-3456-7890",
  },
  address: {
    street: "Jl. Melati No. 12, RT 01/RW 02",
    area: "Kel. Sukamaju, Kec. Cibeunying",
    city: "Bandung, Jawa Barat 40121",
    short: "Jl. Melati No. 12, Kel. Sukamaju, Bandung",
  },
  mapsQuery: "Jl. Melati No. 12, Sukamaju, Cibeunying, Bandung",
  hours: [
    { day: "Selasa – Minggu", time: "09.00 – 20.00 WIB" },
    { day: "Senin", time: "Tutup" },
  ],
  delivery: {
    fee: 7000,
    radiusKm: 5,
    label: "Diantar",
  },
  pickup: {
    label: "Ambil sendiri",
  },
} as const;

export const SITE_HOURS_SHORT = "Selasa–Minggu, 09.00–20.00 WIB";

export const ADDRESS_ONE_LINE = `${SITE.address.street}, ${SITE.address.area}, ${SITE.address.city}`;

export const MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SITE.mapsQuery,
)}`;

export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  SITE.mapsQuery,
)}`;

export type OrderStep = {
  title: string;
  description: string;
};

export const ORDER_STEPS: OrderStep[] = [
  {
    title: "Pilih menu",
    description: "Telusuri katalog dan tambahkan hidangan yang Anda inginkan ke keranjang.",
  },
  {
    title: "Atur jumlah",
    description: "Ubah jumlah setiap menu langsung dari keranjang atau halaman pemesanan.",
  },
  {
    title: "Lengkapi data",
    description: "Isi nama dan nomor WhatsApp, lalu pilih ambil sendiri atau diantar.",
  },
  {
    title: "Kirim via WhatsApp",
    description: "Pesanan tersusun otomatis menjadi pesan WhatsApp untuk dikonfirmasi penjual.",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ: FaqItem[] = [
  {
    question: "Apakah bisa memesan untuk acara atau kumpul keluarga?",
    answer:
      "Bisa. Tuliskan jumlah porsi dan waktu pengambilan atau pengiriman pada kolom catatan pesanan, lalu konfirmasi ketersediaannya melalui WhatsApp.",
  },
  {
    question: "Bagaimana cara pembayaran?",
    answer:
      "Pembayaran dikonfirmasi langsung oleh penjual melalui WhatsApp. Situs ini tidak memproses pembayaran daring dan tidak menyimpan data pembayaran.",
  },
  {
    question: "Sejauh mana area pengiriman?",
    answer:
      "Pengantaran tersedia untuk alamat dalam radius 5 km dengan ongkos kirim Rp 7.000. Alamat di luar radius akan dikonfirmasi terlebih dahulu melalui WhatsApp.",
  },
  {
    question: "Apakah harga sudah termasuk ongkos kirim?",
    answer:
      "Belum. Harga menu belum termasuk ongkos kirim. Rincian ongkos kirim ditampilkan pada ringkasan pesanan sebelum pesan dikirim.",
  },
  {
    question: "Apakah Rasa Nusantara usaha nyata?",
    answer:
      "Bukan. Rasa Nusantara adalah UMKM fiktif untuk keperluan proyek akademik. Menu, harga, alamat, dan kontak di situs ini merupakan contoh, dan foto yang digunakan hanyalah ilustrasi.",
  },
];
