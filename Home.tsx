import aboutKitchen from "@/assets/photos/about-kitchen.jpg";
import aboutSpread from "@/assets/photos/about-spread.jpg";
import heroSpread from "@/assets/photos/hero-spread.jpg";
import { buttonStyles } from "@/components/Button";
import { ArrowRight, Check, Store, Truck, WhatsApp } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { FEATURED_PRODUCTS } from "@/data/products";
import { ORDER_STEPS, SITE } from "@/data/site";
import { Link } from "@/lib/router";

const ABOUT_POINTS = [
  "Katalog delapan menu dengan tiga kategori",
  "Keranjang belanja dengan jumlah yang bisa diubah",
  "Pilihan ambil sendiri atau diantar",
  "Pesan pesanan tersusun otomatis ke WhatsApp",
];

export function Home() {
  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-charcoal-950 text-sand-100">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-48 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(214,185,146,0.22),transparent_62%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-28 bottom-[-12rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(226,208,180,0.10),transparent_65%)]"
        />
        <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-30" />

        <div className="wrap relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:py-24">
          <div>
            <p className="eyebrow text-sand-300">Masakan Rumahan Nusantara</p>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,6.2vw,4.75rem)] font-light leading-[1.02] tracking-[-0.025em] text-sand-50">
              Hangatnya <em className="italic text-sand-300">cita rasa</em> Nusantara, langsung ke
              meja Anda.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-sand-200/75 md:text-lg">
              Delapan menu rumahan pilihan, dari nasi ayam bakar hingga es cendol. Pilih menu, atur
              jumlah, lalu kirim pesanan Anda melalui WhatsApp—untuk diambil sendiri atau diantar.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/menu" className={buttonStyles("light", "lg")}>
                Lihat Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/pesan" className={buttonStyles("outlineLight", "lg")}>
                Pesan Sekarang
              </Link>
            </div>

            <ul className="mt-12 grid max-w-lg gap-4 border-t border-sand-100/12 pt-7 text-sm text-sand-200/80 sm:grid-cols-3 sm:gap-5">
              <li className="flex items-start gap-2.5">
                <Store className="mt-0.5 h-[1.15rem] w-[1.15rem] shrink-0 text-sand-400" />
                <span>Ambil sendiri di lokasi</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Truck className="mt-0.5 h-[1.15rem] w-[1.15rem] shrink-0 text-sand-400" />
                <span>Diantar hingga {SITE.delivery.radiusKm} km</span>
              </li>
              <li className="flex items-start gap-2.5">
                <WhatsApp className="mt-0.5 h-[1.15rem] w-[1.15rem] shrink-0 text-sand-400" />
                <span>Pesan lewat WhatsApp</span>
              </li>
            </ul>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-sand-100/10 bg-charcoal-900 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.85)]">
              <img
                src={heroSpread}
                alt="Ilustrasi aneka hidangan Nusantara tersaji dalam satu meja"
                width={1400}
                height={1050}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent"
              />
              <p className="absolute bottom-5 left-5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-sand-100/80 sm:bottom-6 sm:left-6">
                Ilustrasi hidangan
              </p>
            </div>

            <div className="absolute -bottom-6 -left-3 hidden rounded-2xl border border-charcoal-900/10 bg-sand-100 px-5 py-4 text-charcoal-950 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)] sm:block lg:-left-8">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-charcoal-500">
                Siap dipesan
              </p>
              <p className="mt-1.5 font-display text-2xl leading-none">8 menu pilihan</p>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- Menu */}
      <section className="bg-sand-50 py-16 md:py-24">
        <div className="wrap">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Katalog Menu</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.02em] text-charcoal-950">
                Pilihan dari dapur kami
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-500">
                Empat hidangan nasi, dua camilan, dan dua minuman segar. Semua jumlahnya bisa diatur
                langsung dari keranjang.
              </p>
            </div>
            <Link to="/menu" className={buttonStyles("outlineDark", "md", "shrink-0")}>
              Lihat semua menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-charcoal-500">
            Harga dalam Rupiah. Foto merupakan ilustrasi.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------------- Cara pesan */}
      <section className="border-y border-charcoal-900/10 bg-sand-100 py-16 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Cara Pesan</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,2.9rem)] font-normal leading-[1.07] tracking-[-0.02em] text-charcoal-950">
              Empat langkah menuju meja makan.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-charcoal-600">
              Tanpa aplikasi tambahan. Pesanan Anda disusun rapi di situs ini, lalu diteruskan
              melalui WhatsApp.
            </p>
          </Reveal>

          <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {ORDER_STEPS.map((step, index) => (
              <li key={step.title} className="border-t border-charcoal-900/15 pt-5">
                <span className="font-display text-[1.7rem] leading-none text-sand-600">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold text-charcoal-950">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------ Tentang kami */}
      <section className="bg-sand-50 py-16 md:py-24">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-charcoal-900/10 bg-sand-200">
              <img
                src={aboutSpread}
                alt="Ilustrasi aneka lauk dalam satu hidangan"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 right-4 hidden w-44 overflow-hidden rounded-2xl border-4 border-sand-50 bg-sand-200 shadow-xl sm:block md:w-52">
              <img
                src={aboutKitchen}
                alt="Ilustrasi dapur rumahan"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal>
            <p className="eyebrow">Tentang Kami</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,2.9rem)] font-normal leading-[1.07] tracking-[-0.02em] text-charcoal-950">
              Dari dapur rumahan, untuk meja makan Anda.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-600">
              Rasa Nusantara adalah UMKM fiktif yang dibuat untuk keperluan proyek akademik. Situs
              ini memperlihatkan bagaimana katalog menu, keranjang, dan pemesanan WhatsApp bekerja
              dalam satu alur yang sederhana.
            </p>

            <ul className="mt-7 space-y-3.5">
              {ABOUT_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-700"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sand-200 text-charcoal-700">
                    <Check className="h-3 w-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <Link to="/tentang" className={buttonStyles("outlineDark", "md", "mt-8")}>
              Selengkapnya tentang kami
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- Ajakan CTA */}
      <section className="bg-sand-50 pb-16 md:pb-24">
        <div className="wrap">
          <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-charcoal-950 px-6 py-12 text-sand-100 md:px-12 md:py-16">
            <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-30" />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_center,rgba(214,185,146,0.22),transparent_62%)]"
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow text-sand-300">Pesan Sekarang</p>
                <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3rem)] font-normal leading-[1.06] tracking-[-0.02em] text-sand-50">
                  Siap menyantap masakan Nusantara?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-sand-200/75">
                  Buka katalog menu, tambahkan pilihan Anda ke keranjang, dan selesaikan pesanan
                  dalam beberapa menit.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/menu" className={buttonStyles("light", "lg")}>
                  Buka Menu
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/pesan" className={buttonStyles("outlineLight", "lg")}>
                  Halaman Pemesanan
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
