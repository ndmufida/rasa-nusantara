import { useRef } from "react";
import { buttonStyles } from "@/components/Button";
import { ArrowRight, Bag, Trash, X } from "@/components/Icons";
import { QuantityStepper } from "@/components/QuantityStepper";
import { MAX_QTY } from "@/data/products";
import { formatRupiah } from "@/lib/format";
import { useFocusTrap, useKeyDown, useLockBodyScroll } from "@/lib/hooks";
import { Link } from "@/lib/router";
import { useCart } from "@/store/cart";

export function CartDrawer() {
  const { entries, count, subtotal, setQty, remove, isDrawerOpen, closeDrawer } = useCart();
  const dialogRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(isDrawerOpen);
  useFocusTrap(dialogRef, isDrawerOpen);
  useKeyDown(
    (event) => {
      if (event.key === "Escape") closeDrawer();
    },
    isDrawerOpen,
  );

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="judul-keranjang"
    >
      <button
        type="button"
        aria-label="Tutup keranjang"
        onClick={closeDrawer}
        className="absolute inset-0 h-full w-full cursor-default bg-charcoal-950/60 backdrop-blur-[2px] animate-fade-in"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-sand-50 shadow-[-24px_0_60px_-30px_rgba(19,17,16,0.6)] outline-none animate-slide-in-right"
      >
        <header className="flex items-center justify-between gap-4 border-b border-charcoal-900/10 px-5 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <h2
              id="judul-keranjang"
              className="font-display text-[1.5rem] leading-none text-charcoal-950"
            >
              Keranjang
            </h2>
            <span className="rounded-full bg-sand-200 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-charcoal-600">
              {count} item
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Tutup keranjang"
            className="grid h-10 w-10 place-items-center rounded-full border border-charcoal-900/15 text-charcoal-800 transition hover:border-charcoal-900/40 hover:bg-sand-100"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {entries.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-sand-200 text-charcoal-600">
              <Bag className="h-7 w-7" />
            </span>
            <p className="mt-5 font-display text-2xl text-charcoal-950">Keranjang masih kosong</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-charcoal-500">
              Pilih menu dari katalog untuk mulai menyusun pesanan Anda.
            </p>
            <Link to="/menu" onClick={closeDrawer} className={buttonStyles("dark", "md", "mt-6")}>
              Lihat Menu
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-charcoal-900/8 overflow-y-auto px-5 md:px-6">
              {entries.map((entry) => (
                <li key={entry.product.id} className="flex gap-4 py-4">
                  <img
                    src={entry.product.image}
                    alt=""
                    width={80}
                    height={80}
                    className="h-20 w-20 shrink-0 rounded-2xl bg-sand-200 object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold leading-snug text-charcoal-950">
                        {entry.product.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => remove(entry.product.id)}
                        aria-label={`Hapus ${entry.product.name} dari keranjang`}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-charcoal-500 transition hover:bg-bara-100 hover:text-bara-600"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-charcoal-500">
                      {formatRupiah(entry.product.price)} / {entry.product.unit}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <QuantityStepper
                        size="sm"
                        value={entry.qty}
                        max={MAX_QTY}
                        onChange={(next) => setQty(entry.product.id, next)}
                        onRemove={() => remove(entry.product.id)}
                        label={entry.product.name}
                      />
                      <span className="text-sm font-semibold tabular-nums text-charcoal-950">
                        {formatRupiah(entry.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-charcoal-900/10 px-5 py-5 md:px-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-charcoal-600">Subtotal</span>
                <span className="font-display text-[1.7rem] font-semibold leading-none tabular-nums text-charcoal-950">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-charcoal-500">
                Ongkos kirim dan total akhir dihitung di halaman pemesanan.
              </p>
              <Link
                to="/pesan"
                onClick={closeDrawer}
                className={buttonStyles("dark", "lg", "mt-4 w-full")}
              >
                Lanjut ke Pemesanan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/menu"
                onClick={closeDrawer}
                className={buttonStyles("ghost", "sm", "mt-2 w-full")}
              >
                Tambah menu lain
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
