import { buttonStyles } from "@/components/Button";
import { ArrowUpRight, Clock, Info, MapPin, Navigation, Store, Truck } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { MAPS_DIRECTIONS_URL, MAPS_SEARCH_URL, SITE } from "@/data/site";
import { formatRupiah } from "@/lib/format";

const MAP_LABEL_STYLE = {
  fill: "#625a4e",
  fontSize: 12,
  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  letterSpacing: "0.14em",
  fontWeight: 600,
} as const;

function MapIllustration() {
  return (
    <svg
      viewBox="0 0 600 500"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Ilustrasi peta lokasi Rasa Nusantara di Jl. Melati"
      className="h-full w-full"
    >
      <rect width="600" height="500" fill="#eee2cf" />

      {/* Blok bangunan */}
      <g fill="#e3d2b8">
        <rect x="36" y="34" width="150" height="108" rx="16" />
        <rect x="232" y="34" width="132" height="84" rx="16" />
        <rect x="412" y="34" width="154" height="112" rx="16" />
        <rect x="36" y="204" width="120" height="122" rx="16" />
        <rect x="430" y="204" width="136" height="122" rx="16" />
        <rect x="54" y="380" width="128" height="92" rx="16" />
        <rect x="300" y="386" width="160" height="84" rx="16" />
        <rect x="56" y="204" width="118" height="122" rx="16" fill="#d9c8ab" />
      </g>

      {/* Taman kota */}
      <g>
        <rect x="246" y="212" width="126" height="112" rx="22" fill="#d4d3b8" />
        <circle cx="282" cy="250" r="11" fill="#b9bd9d" />
        <circle cx="318" cy="272" r="14" fill="#b9bd9d" />
        <circle cx="334" cy="242" r="9" fill="#b9bd9d" />
        <text x="252" y="308" {...MAP_LABEL_STYLE} fontSize={10}>
          TAMAN KOTA
        </text>
      </g>

      {/* Jalan utama */}
      <g stroke="#fbf7ef" strokeWidth="28" strokeLinecap="round" fill="none">
        <path d="M0 172 H600" />
        <path d="M0 352 H600" />
        <path d="M208 0 V500" />
        <path d="M396 0 V500" />
      </g>
      <g stroke="#1c1916" strokeOpacity="0.07" strokeWidth="1.5" strokeDasharray="8 14" fill="none">
        <path d="M0 172 H600" />
        <path d="M0 352 H600" />
        <path d="M208 0 V500" />
        <path d="M396 0 V500" />
      </g>

      {/* Nama jalan */}
      <text x="26" y="160" {...MAP_LABEL_STYLE}>
        JL. KENANGA
      </text>
      <text x="26" y="340" {...MAP_LABEL_STYLE}>
        JL. MELATI
      </text>
      <text x="196" y="420" {...MAP_LABEL_STYLE} transform="rotate(-90 196 420)">
        JL. CEMPAKA
      </text>
      <text x="384" y="112" {...MAP_LABEL_STYLE} transform="rotate(-90 384 112)">
        JL. ANGGREK
      </text>

      {/* Penanda lokasi */}
      <g>
        <circle cx="362" cy="300" r="46" fill="#1c1916" opacity="0.06" />
        <ellipse cx="362" cy="352" rx="20" ry="7" fill="#1c1916" opacity="0.16" />
        <path
          d="M362 272c-15.5 0-28 12.4-28 27.7 0 20.6 28 50.3 28 50.3s28-29.7 28-50.3c0-15.3-12.5-27.7-28-27.7z"
          fill="#1c1916"
        />
        <circle cx="362" cy="300" r="9.5" fill="#f6efe2" />
      </g>

      {/* Pinggiran peta */}
      <rect x="0.5" y="0.5" width="599" height="499" fill="none" stroke="#1c1916" strokeOpacity="0.08" />
    </svg>
  );
}

export function Location() {
  return (
    <>
      <PageHeader
        eyebrow="Lokasi & Jam Buka"
        title={
          <>
            Temukan <em className="italic text-sand-700">kami</em>
          </>
        }
        lead="Alamat dan jam operasional berikut adalah data contoh untuk keperluan proyek akademik. Gunakan sebagai gambaran informasi usaha."
      />

      <section className="wrap grid gap-6 py-12 md:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <div className="space-y-5">
          {/* Alamat */}
          <Reveal className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6 md:p-7">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-200 text-charcoal-800">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-[1.5rem] leading-none text-charcoal-950">Alamat</h2>
                <address className="mt-3 text-sm leading-relaxed text-charcoal-600 not-italic">
                  {SITE.address.street}
                  <br />
                  {SITE.address.area}
                  <br />
                  {SITE.address.city}
                </address>
                <a
                  href={MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles("outlineDark", "sm", "mt-4")}
                >
                  Buka di Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Jam operasional */}
          <Reveal className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6 md:p-7">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-200 text-charcoal-800">
                <Clock className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-[1.5rem] leading-none text-charcoal-950">
                  Jam operasional
                </h2>
                <dl className="mt-4 divide-y divide-charcoal-900/8 border-y border-charcoal-900/8 text-sm">
                  {SITE.hours.map((entry) => (
                    <div key={entry.day} className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-charcoal-600">{entry.day}</dt>
                      <dd className="font-medium text-charcoal-950">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-500">
                  Pesan melalui WhatsApp kapan saja. Balasan mengikuti jam operasional.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Pengantaran & pengambilan */}
          <Reveal className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6 md:p-7">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-200 text-charcoal-800">
                <Truck className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-[1.5rem] leading-none text-charcoal-950">
                  Pengantaran &amp; pengambilan
                </h2>
                <ul className="mt-4 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <Store className="mt-0.5 h-4 w-4 shrink-0 text-charcoal-500" />
                    <span>
                      <span className="font-semibold text-charcoal-950">Ambil sendiri</span>
                      <span className="mt-1 block leading-relaxed text-charcoal-600">
                        Tanpa biaya tambahan. Waktu pengambilan dikonfirmasi melalui WhatsApp.
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Truck className="mt-0.5 h-4 w-4 shrink-0 text-charcoal-500" />
                    <span>
                      <span className="font-semibold text-charcoal-950">Diantar</span>
                      <span className="mt-1 block leading-relaxed text-charcoal-600">
                        Radius {SITE.delivery.radiusKm} km dengan ongkos kirim{" "}
                        {formatRupiah(SITE.delivery.fee)}. Alamat di luar radius dikonfirmasi terlebih
                        dahulu.
                      </span>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Peta ilustrasi */}
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative overflow-hidden rounded-[2rem] border border-charcoal-900/10 bg-sand-200 shadow-[0_36px_70px_-45px_rgba(28,25,22,0.55)]">
            <div className="aspect-[6/5] w-full">
              <MapIllustration />
            </div>

            <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-charcoal-900/10 bg-cream/95 px-4 py-3 backdrop-blur-sm sm:inset-x-5 sm:bottom-5">
              <div className="min-w-0">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-charcoal-500">
                  Rasa Nusantara
                </p>
                <p className="mt-1 truncate text-sm font-medium text-charcoal-900">
                  {SITE.address.street}
                </p>
              </div>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles("dark", "sm")}
              >
                <Navigation className="h-4 w-4" />
                Petunjuk arah
              </a>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-charcoal-500">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <p>
              Peta di atas adalah ilustrasi, bukan peta sebenarnya. Tautan Google Maps mengarah pada
              pencarian alamat contoh yang tertulis di halaman ini.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
