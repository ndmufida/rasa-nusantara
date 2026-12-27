import { useEffect, useRef, useState } from "react";
import { buttonStyles } from "@/components/Button";
import { Bag, MenuIcon, WhatsApp, X } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { useFocusTrap, useKeyDown, useLockBodyScroll } from "@/lib/hooks";
import { Link, type Route } from "@/lib/router";
import { buildWhatsAppUrl } from "@/lib/format";
import { useCart } from "@/store/cart";
import { cn } from "@/utils/cn";

const NAV: { to: string; label: string; route: Route }[] = [
  { to: "/", label: "Beranda", route: "beranda" },
  { to: "/tentang", label: "Tentang", route: "tentang" },
  { to: "/menu", label: "Menu", route: "menu" },
  { to: "/galeri", label: "Galeri", route: "galeri" },
  { to: "/lokasi", label: "Lokasi", route: "lokasi" },
  { to: "/kontak", label: "Kontak", route: "kontak" },
];

export function Header({ route }: { route: Route }) {
  const { count, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useLockBodyScroll(mobileOpen);
  useFocusTrap(mobilePanelRef, mobileOpen);
  useKeyDown(
    (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    },
    mobileOpen,
  );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-charcoal-900/10 bg-sand-50/92 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-3 sm:gap-4 md:h-[72px]">
          <Logo onClick={() => setMobileOpen(false)} />

          <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => {
              const active = route === item.route;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative py-1.5 text-sm font-medium transition-colors",
                    active ? "text-charcoal-950" : "text-charcoal-500 hover:text-charcoal-950",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-0 -bottom-px h-px origin-left bg-charcoal-900 transition-transform duration-300 ease-out",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openDrawer();
              }}
              aria-label={`Buka keranjang${count > 0 ? `, ${count} item` : ""}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-charcoal-900/15 bg-cream px-3 text-sm font-semibold text-charcoal-900 transition hover:border-charcoal-900/40 hover:bg-white sm:px-4"
            >
              <Bag className="h-[1.15rem] w-[1.15rem]" />
              <span className="hidden sm:inline">Keranjang</span>
              <span
                aria-hidden
                className={cn(
                  "grid h-5 min-w-5 place-items-center rounded-full px-1 text-[0.68rem] font-bold leading-none tabular-nums transition-colors",
                  count > 0 ? "bg-charcoal-950 text-sand-50" : "bg-sand-200 text-charcoal-600",
                )}
              >
                {count}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="grid h-11 w-11 place-items-center rounded-full border border-charcoal-900/15 bg-cream text-charcoal-900 transition hover:border-charcoal-900/40 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div
          ref={mobilePanelRef}
          id="menu-mobile"
          tabIndex={-1}
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto overscroll-contain border-t border-charcoal-900/10 bg-sand-50 px-5 pb-8 pt-6 outline-none animate-fade-in md:top-[72px] md:px-8 lg:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col">
            {NAV.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                aria-current={route === item.route ? "page" : undefined}
                className={cn(
                  "flex items-baseline justify-between border-b border-charcoal-900/10 py-4 font-display text-[1.6rem] leading-none transition-colors",
                  route === item.route ? "text-charcoal-950" : "text-charcoal-500",
                )}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden
                  className="font-sans text-[0.68rem] font-semibold tracking-[0.2em] text-charcoal-400"
                >
                  0{index + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 grid gap-3">
            <Link
              to="/pesan"
              onClick={() => setMobileOpen(false)}
              className={buttonStyles("dark", "lg", "w-full")}
            >
              Pesan Sekarang
            </Link>
            <a
              href={buildWhatsAppUrl("Halo Rasa Nusantara, saya ingin bertanya tentang menu.")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles("outlineDark", "lg", "w-full")}
            >
              <WhatsApp className="h-4 w-4" />
              Tanya via WhatsApp
            </a>
          </div>

          <p className="mt-auto pt-8 text-xs leading-relaxed text-charcoal-500">
            Situs ini merupakan bagian dari proyek akademik UMKM fiktif.
          </p>
        </div>
      ) : null}
    </>
  );
}
