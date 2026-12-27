import { ArrowRight, Clock, Info, MapPin } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { SITE } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/format";
import { Link } from "@/lib/router";
import { useCart } from "@/store/cart";
import { cn } from "@/utils/cn";

const FOOTER_NAV = [
  { to: "/", label: "Beranda" },
  { to: "/tentang", label: "Tentang Kami" },
  { to: "/menu", label: "Menu" },
  { to: "/galeri", label: "Galeri" },
  { to: "/lokasi", label: "Lokasi" },
  { to: "/kontak", label: "Kontak" },
];

export function Footer() {
  const { count } = useCart();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-charcoal-950 text-sand-200">
      <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-40" />

      <div className="wrap relative py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_0.7fr_1fr_0.9fr] lg:gap-12">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-200/70">
              {SITE.description}
            </p>
            <div className="mt-6 flex max-w-md gap-3 rounded-2xl border border-sand-100/12 bg-sand-100/[0.04] p-4 text-xs leading-relaxed text-sand-200/70">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sand-300" />
              <p>
                Rasa Nusantara adalah UMKM fiktif untuk keperluan proyek akademik. Menu, harga,
                alamat, dan kontak di situs ini merupakan contoh. Foto hanyalah ilustrasi.
              </p>
            </div>
          </div>

          <nav aria-label="Jelajahi">
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-sand-300/70">
              Jelajahi
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sand-200/75 transition-colors hover:text-sand-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-sand-300/70">
              Kontak
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-sand-200/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand-400" />
                <span className="leading-relaxed">
                  {SITE.address.street}
                  <br />
                  {SITE.address.area}
                  <br />
                  {SITE.address.city}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sand-400" />
                <span className="leading-relaxed">
                  {SITE.hours.map((entry) => (
                    <span key={entry.day} className="block">
                      {entry.day}: {entry.time}
                    </span>
                  ))}
                </span>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl("Halo Rasa Nusantara, saya ingin bertanya.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sand-100 underline decoration-sand-100/30 underline-offset-4 transition hover:decoration-sand-100"
                >
                  {SITE.whatsapp.display}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-sand-300/70">
              Pemesanan
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-sand-200/75">
              <li>Ambil sendiri di lokasi, tanpa biaya tambahan.</li>
              <li>
                Diantar dalam radius {SITE.delivery.radiusKm} km dengan ongkos kirim Rp{" "}
                {SITE.delivery.fee.toLocaleString("id-ID")}.
              </li>
              <li>Pesanan dikonfirmasi melalui WhatsApp.</li>
            </ul>
            <Link
              to="/pesan"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sand-50 underline decoration-sand-100/30 underline-offset-4 transition hover:decoration-sand-100"
            >
              Buka halaman pemesanan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="wrap relative border-t border-sand-100/10 py-5">
        <div className="flex flex-col gap-2 text-xs text-sand-200/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Rasa Nusantara — proyek akademik UMKM fiktif.</p>
          <p>Ilustrasi foto: Pexels.</p>
        </div>
      </div>

      {/* Ruang agar bilah keranjang seluler tidak menutupi baris terakhir footer. */}
      <div aria-hidden className={cn("h-16 lg:hidden", count > 0 ? "block" : "hidden")} />
    </footer>
  );
}
