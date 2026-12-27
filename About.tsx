import aboutKitchen from "@/assets/photos/about-kitchen.jpg";
import aboutSpread from "@/assets/photos/about-spread.jpg";
import { buttonStyles } from "@/components/Button";
import { ArrowRight, Check, Info, Leaf, MessageCircle } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Link } from "@/lib/router";

const VALUES = [
  {
    title: "Sederhana",
    description:
      "Alur pemesanan dibuat singkat: pilih menu, atur jumlah, isi data pemesan, lalu kirim pesanan.",
    Icon: Leaf,
  },
  {
    title: "Transparan",
    description:
      "Harga per satuan, rincian jumlah, dan ongkos kirim ditampilkan sebelum pesanan dikirim.",
    Icon: Info,
  },
  {
    title: "Terhubung",
    description:
      "Pesanan diteruskan melalui WhatsApp agar penjual dan pembeli dapat langsung berkomunikasi.",
    Icon: MessageCircle,
  },
];

const INCLUDED = [
  "Katalog delapan menu dengan filter kategori Nasi, Camilan, dan Minuman",
  "Keranjang belanja dengan jumlah yang bisa diubah dan tersimpan di peramban",
  "Perhitungan subtotal, ongkos kirim, dan total pesanan",
  "Validasi nama, nomor WhatsApp, dan alamat pengiriman",
  "Pilihan ambil sendiri atau diantar, serta pesan pesanan otomatis ke WhatsApp",
];

const EXCLUDED = [
  "Akun, proses masuk, atau pendaftaran pengguna",
  "Pembayaran daring dan penyimpanan data pembayaran",
  "Ulasan, testimoni, atau penilaian pelanggan",
  "Statistik usaha yang tidak dapat diverifikasi",
  "Riwayat usaha yang direkayasa, termasuk tahun pendirian",
];

export function About() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang Kami"
        title={
          <>
            Rasa <em className="italic text-sand-700">Nusantara</em>
          </>
        }
        lead="Sebuah UMKM fiktif yang dibuat untuk keperluan proyek akademik. Situs ini menjadi contoh bagaimana UMKM kuliner dapat menampilkan katalog menu dan menerima pesanan melalui WhatsApp."
      />

      {/* -------------------------------------------------------- Cerita singkat */}
      <section className="bg-sand-50 py-14 md:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Cerita singkat</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.8rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal-950">
              Situs contoh untuk alur pemesanan yang nyata.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal-600">
              <p>
                Rasa Nusantara bukan usaha nyata. Nama, menu, harga, alamat, dan nomor kontak di
                situs ini merupakan contoh yang dirancang untuk keperluan pembelajaran.
              </p>
              <p>
                Kami membangun situs ini untuk memperlihatkan alur pemesanan yang sederhana:
                pengunjung melihat katalog menu, menambahkan hidangan ke keranjang, mengisi data
                pemesan, lalu meneruskan pesanan melalui WhatsApp. Tidak ada akun, tidak ada
                pembayaran daring, dan tidak ada data pelanggan yang disimpan di situs.
              </p>
              <p>
                Menu yang ditampilkan berjumlah delapan: empat hidangan nasi, dua camilan, dan dua
                minuman. Foto yang digunakan hanyalah ilustrasi.
              </p>
            </div>
          </Reveal>

          <Reveal className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-charcoal-900/10 bg-sand-200">
              <img
                src={aboutSpread}
                alt="Ilustrasi aneka hidangan Nusantara di atas meja kayu"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-charcoal-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <p>Ilustrasi hidangan. Foto bukan dokumentasi usaha nyata.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------------- Prinsip */}
      <section className="border-y border-charcoal-900/10 bg-sand-100 py-14 md:py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Prinsip</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.8rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal-950">
              Tiga hal yang ingin ditampilkan situs ini
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {VALUES.map(({ title, description, Icon }) => (
              <Reveal
                key={title}
                className="flex h-full flex-col rounded-[1.6rem] border border-charcoal-900/10 bg-cream p-6 md:p-7"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-sand-200 text-charcoal-800">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-[1.45rem] leading-none text-charcoal-950">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-600">{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Ruang lingkup */}
      <section className="bg-sand-50 py-14 md:py-20">
        <div className="wrap">
          <Reveal className="rounded-[2rem] border border-charcoal-900/10 bg-sand-100 p-6 md:p-10">
            <p className="eyebrow">Ruang lingkup proyek</p>
            <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.9rem,3.8vw,2.8rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal-950">
              Apa yang ada dan apa yang sengaja tidak disertakan
            </h2>

            <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <h3 className="text-sm font-semibold text-charcoal-950">Yang tersedia di situs</h3>
                <ul className="mt-4 space-y-3">
                  {INCLUDED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-700"
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-charcoal-950 text-sand-50">
                        <Check className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-charcoal-950">
                  Yang sengaja tidak disertakan
                </h3>
                <ul className="mt-4 space-y-3">
                  {EXCLUDED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-600"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.55rem] block h-px w-5 shrink-0 bg-charcoal-400"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-8 max-w-3xl border-t border-charcoal-900/10 pt-6 text-sm leading-relaxed text-charcoal-600">
              Dengan batasan tersebut, situs ini fokus pada fungsi inti pemesanan: melihat menu,
              mengatur jumlah, dan mengirim pesanan melalui WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/menu" className={buttonStyles("dark", "lg")}>
                Lihat Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/kontak" className={buttonStyles("outlineDark", "lg")}>
                Hubungi Kami
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- Cuplikan */}
      <section className="bg-sand-50 pb-16 md:pb-24">
        <div className="wrap">
          <Reveal className="flex flex-col items-start gap-8 overflow-hidden rounded-[2rem] border border-charcoal-900/10 bg-cream p-6 md:flex-row md:items-center md:p-8">
            <div className="w-full overflow-hidden rounded-[1.5rem] bg-sand-200 md:w-72 md:shrink-0">
              <img
                src={aboutKitchen}
                alt="Ilustrasi suasana dapur rumahan"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover md:aspect-[4/3.4]"
              />
            </div>
            <div>
              <p className="eyebrow">Catatan</p>
              <h2 className="mt-3 font-display text-[clamp(1.7rem,3.2vw,2.3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-charcoal-950">
                Dibuat untuk pembelajaran, bukan untuk klaim usaha.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal-600">
                Seluruh isi situs—mulai dari nama, menu, harga, hingga ilustrasi—adalah bagian dari
                latihan merancang dan membangun situs UMKM. Bila Anda menggunakan struktur ini untuk
                usaha nyata, ganti data contoh dengan informasi yang benar-benar dapat
                dipertanggungjawabkan.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
