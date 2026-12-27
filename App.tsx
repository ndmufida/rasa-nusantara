import { useEffect, type ComponentType } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { CartToast } from "@/components/CartToast";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCartBar } from "@/components/MobileCartBar";
import { useRoute, type Route } from "@/lib/router";
import { About } from "@/pages/About";
import { Contact } from "@/pages/Contact";
import { Gallery } from "@/pages/Gallery";
import { Home } from "@/pages/Home";
import { Location as LocationPage } from "@/pages/Location";
import { Order } from "@/pages/Order";
import { Products } from "@/pages/Products";
import { CartProvider } from "@/store/cart";

const PAGE_TITLES: Record<Route, string> = {
  beranda: "Rasa Nusantara — Masakan Rumahan Nusantara",
  tentang: "Tentang Kami — Rasa Nusantara",
  menu: "Menu — Rasa Nusantara",
  galeri: "Galeri — Rasa Nusantara",
  lokasi: "Lokasi — Rasa Nusantara",
  kontak: "Kontak — Rasa Nusantara",
  pesan: "Pemesanan — Rasa Nusantara",
};

const PAGES: Record<Route, ComponentType> = {
  beranda: Home,
  tentang: About,
  menu: Products,
  galeri: Gallery,
  lokasi: LocationPage,
  kontak: Contact,
  pesan: Order,
};

function SiteShell() {
  const { route } = useRoute();
  const Page = PAGES[route];

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [route]);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  return (
    <div className="flex min-h-screen flex-col">
      <button
        type="button"
        onClick={() => document.getElementById("konten")?.focus()}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-charcoal-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-sand-50"
      >
        Lewati ke konten
      </button>

      <Header route={route} />

      <main id="konten" tabIndex={-1} className="flex-1 outline-none">
        <Page />
      </main>

      <Footer />
      <CartDrawer />
      <CartToast />
      <MobileCartBar route={route} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <SiteShell />
    </CartProvider>
  );
}
