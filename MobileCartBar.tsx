import { Bag } from "@/components/Icons";
import { formatRupiah } from "@/lib/format";
import type { Route } from "@/lib/router";
import { useCart } from "@/store/cart";

/** Bilah ringkas di bagian bawah layar seluler untuk membuka keranjang. */
export function MobileCartBar({ route }: { route: Route }) {
  const { count, subtotal, isDrawerOpen, openDrawer } = useCart();

  if (route === "pesan" || count === 0 || isDrawerOpen) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-[55] animate-fade-up lg:hidden">
      <button
        type="button"
        onClick={openDrawer}
        aria-label={`Buka keranjang, ${count} item, subtotal ${formatRupiah(subtotal)}`}
        className="flex w-full items-center justify-between gap-4 rounded-full bg-charcoal-950 px-5 py-3.5 text-sand-50 shadow-[0_20px_40px_-18px_rgba(19,17,16,0.8)] transition active:scale-[0.99]"
      >
        <span className="flex items-center gap-2.5 text-sm font-semibold">
          <span className="relative mr-1.5 inline-flex">
            <Bag className="h-5 w-5" />
            <span
              aria-hidden
              className="absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-sand-300 px-1 text-[0.6rem] font-bold leading-none text-charcoal-950"
            >
              {count}
            </span>
          </span>
          Lihat Pesanan
        </span>
        <span className="text-sm font-semibold tabular-nums">{formatRupiah(subtotal)}</span>
      </button>
    </div>
  );
}
