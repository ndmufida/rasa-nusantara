import { useEffect, useRef, useState } from "react";
import esCendol from "@/assets/products/es-cendol.jpg";
import esTehManis from "@/assets/products/es-teh-manis.jpg";
import klepon from "@/assets/products/klepon.jpg";
import nasiAyamBakar from "@/assets/products/nasi-ayam-bakar.jpg";
import nasiAyamGeprek from "@/assets/products/nasi-ayam-geprek.jpg";
import nasiLiwetSunda from "@/assets/products/nasi-liwet-sunda.jpg";
import nasiRendangSapi from "@/assets/products/nasi-rendang-sapi.jpg";
import pastelGoreng from "@/assets/products/pastel-goreng.jpg";
import galCendol from "@/assets/photos/gal-cendol.jpg";
import galKlepon from "@/assets/photos/gal-klepon.jpg";
import galLiwet from "@/assets/photos/gal-liwet.jpg";
import galRendang from "@/assets/photos/gal-rendang.jpg";
import galTeh from "@/assets/photos/gal-teh.jpg";
import heroSpread from "@/assets/photos/hero-spread.jpg";
import { buttonStyles } from "@/components/Button";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CATEGORIES, CATEGORY_LABEL, type CategoryId } from "@/data/products";
import { useFocusTrap, useKeyDown, useLockBodyScroll } from "@/lib/hooks";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";

type Shot = {
  src: string;
  alt: string;
  caption: string;
  category: CategoryId;
  ratio: string;
};

const SHOTS: Shot[] = [
  {
    src: heroSpread,
    alt: "Aneka hidangan Nusantara tersaji dalam satu meja",
    caption: "Hidangan Nusantara dalam satu meja",
    category: "nasi",
    ratio: "aspect-[4/3]",
  },
  {
    src: klepon,
    alt: "Klepon hijau berbalut kelapa parut di atas piring",
    caption: "Klepon berbalut kelapa parut",
    category: "camilan",
    ratio: "aspect-[3/4]",
  },
  {
    src: nasiRendangSapi,
    alt: "Nasi rendang sapi dengan sambal merah",
    caption: "Nasi rendang sapi",
    category: "nasi",
    ratio: "aspect-square",
  },
  {
    src: esCendol,
    alt: "Es cendol dalam gelas kaca dengan santan dan gula merah",
    caption: "Es cendol dalam gelas kaca",
    category: "minuman",
    ratio: "aspect-[4/3]",
  },
  {
    src: nasiAyamBakar,
    alt: "Nasi ayam bakar dengan lalapan dan sambal",
    caption: "Nasi ayam bakar",
    category: "nasi",
    ratio: "aspect-[4/3]",
  },
  {
    src: pastelGoreng,
    alt: "Pastel goreng keemasan yang renyah",
    caption: "Pastel goreng",
    category: "camilan",
    ratio: "aspect-[4/3]",
  },
  {
    src: galLiwet,
    alt: "Nasi liwet dengan aneka lauk di atas daun pisang",
    caption: "Nasi liwet dengan aneka lauk",
    category: "nasi",
    ratio: "aspect-[3/4]",
  },
  {
    src: esTehManis,
    alt: "Es teh manis dalam gelas kaca berisi es batu",
    caption: "Es teh manis",
    category: "minuman",
    ratio: "aspect-[3/4]",
  },
  {
    src: nasiAyamGeprek,
    alt: "Nasi ayam geprek dengan sambal dan lalapan",
    caption: "Nasi ayam geprek",
    category: "nasi",
    ratio: "aspect-square",
  },
  {
    src: galRendang,
    alt: "Rendang sapi berbumbu rempah di atas piring",
    caption: "Rendang sapi berbumbu rempah",
    category: "nasi",
    ratio: "aspect-[4/3]",
  },
  {
    src: galKlepon,
    alt: "Klepon disajikan dalam wadah dari kelapa",
    caption: "Klepon dalam wadah kelapa",
    category: "camilan",
    ratio: "aspect-[4/3]",
  },
  {
    src: galCendol,
    alt: "Es cendol disajikan dingin dengan santan",
    caption: "Es cendol disajikan dingin",
    category: "minuman",
    ratio: "aspect-[4/3]",
  },
  {
    src: galTeh,
    alt: "Es teh manis dengan es batu di atas meja kayu",
    caption: "Es teh manis di atas meja kayu",
    category: "minuman",
    ratio: "aspect-square",
  },
  {
    src: nasiLiwetSunda,
    alt: "Nasi liwet Sunda dengan aneka lauk",
    caption: "Nasi liwet Sunda",
    category: "nasi",
    ratio: "aspect-[3/4]",
  },
];

type Filter = CategoryId | "semua";

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: "semua", label: "Semua", count: SHOTS.length },
  ...CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    count: SHOTS.filter((shot) => shot.category === category.id).length,
  })),
];

function Lightbox({
  shots,
  index,
  onClose,
  onStep,
}: {
  shots: Shot[];
  index: number;
  onClose: () => void;
  onStep: (direction: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const active = shots[index];

  useLockBodyScroll(true);
  useFocusTrap(dialogRef, true);
  useKeyDown((event) => {
    if (event.key === "Escape") onClose();
    if (event.key === "ArrowRight") onStep(1);
    if (event.key === "ArrowLeft") onStep(-1);
  });

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau foto: ${active.caption}`}
      className="fixed inset-0 z-[90] flex flex-col bg-charcoal-950/96 outline-none animate-fade-in"
    >
      <button
        type="button"
        aria-label="Tutup pratinjau foto"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <div className="relative flex items-center justify-between gap-4 px-4 py-4 md:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300/80">
          {index + 1} / {shots.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau foto"
          className="grid h-11 w-11 place-items-center rounded-full border border-sand-100/20 text-sand-100 transition hover:border-sand-100/60 hover:bg-sand-100/10"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center gap-2 px-2 pb-4 md:gap-6 md:px-8 md:pb-8">
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Foto sebelumnya"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-sand-100/20 bg-charcoal-950/70 text-sand-100 transition hover:border-sand-100/60 hover:bg-sand-100/10 md:h-12 md:w-12"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <figure className="flex min-h-0 min-w-0 flex-1 flex-col items-center">
          <img
            key={`${active.src}-${index}`}
            src={active.src}
            alt={active.alt}
            className="max-h-[64vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl md:max-h-[68vh] animate-fade-in"
          />
          <figcaption className="mt-4 max-w-xl text-center">
            <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-sand-400">
              {CATEGORY_LABEL[active.category]} · Ilustrasi
            </span>
            <span className="mt-1.5 block font-display text-lg leading-snug text-sand-50 md:text-xl">
              {active.caption}
            </span>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Foto berikutnya"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-sand-100/20 bg-charcoal-950/70 text-sand-100 transition hover:border-sand-100/60 hover:bg-sand-100/10 md:h-12 md:w-12"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("semua");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const shots = filter === "semua" ? SHOTS : SHOTS.filter((shot) => shot.category === filter);

  useEffect(() => {
    setOpenIndex(null);
  }, [filter]);

  const activeShot = openIndex !== null ? shots[openIndex] : undefined;

  const step = (direction: number) => {
    setOpenIndex((current) => {
      if (current === null) return current;
      return (current + direction + shots.length) % shots.length;
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Galeri"
        title={
          <>
            Sajian dari <em className="italic text-sand-700">dapur kami</em>
          </>
        }
        lead="Kumpulan ilustrasi hidangan yang mewakili menu Rasa Nusantara. Pilih kategori, lalu klik foto untuk melihatnya lebih besar."
      />

      <section className="wrap py-10 md:py-14">
        <div className="flex flex-col gap-5 border-b border-charcoal-900/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter kategori galeri"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={active}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                    active
                      ? "border-charcoal-950 bg-charcoal-950 text-sand-50"
                      : "border-charcoal-900/15 bg-cream text-charcoal-600 hover:border-charcoal-900/40 hover:text-charcoal-950",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "text-xs font-semibold tabular-nums",
                      active ? "text-sand-300" : "text-charcoal-400",
                    )}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="text-sm text-charcoal-500">
            <span className="font-semibold text-charcoal-900">{shots.length}</span> foto ilustrasi
          </p>
        </div>

        <div key={filter} className="mt-8 columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4 animate-fade-in">
          {shots.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Buka pratinjau: ${shot.caption}`}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-charcoal-900/10 bg-sand-200 text-left md:mb-4"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
                className={cn(
                  "w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]",
                  shot.ratio,
                )}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/10 to-transparent"
              />
              <span className="absolute left-3 top-3 rounded-full bg-sand-50/92 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-charcoal-700 backdrop-blur-sm">
                {CATEGORY_LABEL[shot.category]}
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
                <span className="font-display text-[1rem] leading-tight text-sand-50 drop-shadow-sm">
                  {shot.caption}
                </span>
                <span
                  aria-hidden
                  className="hidden h-7 w-7 shrink-0 place-items-center rounded-full bg-sand-50/15 text-sand-50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 sm:grid"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </button>
          ))}
        </div>

        <p className="mt-4 text-xs leading-relaxed text-charcoal-500">
          Foto merupakan ilustrasi dari Pexels dan bukan dokumentasi usaha nyata.
        </p>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <Reveal className="flex flex-col gap-6 rounded-[2rem] border border-charcoal-900/10 bg-sand-100 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10">
          <div className="max-w-xl">
            <p className="eyebrow">Siap memesan?</p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal-950">
              Lihat daftar menu lengkapnya.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-600 md:text-base">
              Delapan menu tersedia di katalog. Tambahkan ke keranjang dan kirim pesanan melalui
              WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/menu" className={buttonStyles("dark", "lg")}>
              Lihat Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/pesan" className={buttonStyles("outlineDark", "lg")}>
              Halaman Pemesanan
            </Link>
          </div>
        </Reveal>
      </section>

      {activeShot ? (
        <Lightbox
          shots={shots}
          index={openIndex ?? 0}
          onClose={() => setOpenIndex(null)}
          onStep={step}
        />
      ) : null}
    </>
  );
}
