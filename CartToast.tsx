import { Check } from "@/components/Icons";
import { useCart } from "@/store/cart";

/** Pemberitahuan singkat setiap kali isi keranjang berubah. */
export function CartToast() {
  const { toast, dismissToast, openDrawer } = useCart();

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-24 z-[80] flex justify-center sm:bottom-8">
      <div
        key={toast.id}
        role="status"
        aria-live="polite"
        className="pointer-events-auto flex max-w-md items-center gap-3 rounded-full border border-sand-100/15 bg-charcoal-950 py-2.5 pl-4 pr-2.5 text-sm text-sand-50 shadow-[0_20px_45px_-20px_rgba(19,17,16,0.85)] animate-fade-up"
      >
        <Check className="h-4 w-4 shrink-0 text-sand-300" />
        <span className="min-w-0 flex-1 leading-snug">{toast.message}</span>
        <button
          type="button"
          onClick={() => {
            dismissToast();
            openDrawer();
          }}
          className="shrink-0 rounded-full bg-sand-100/10 px-3 py-1.5 text-xs font-semibold text-sand-100 transition hover:bg-sand-100/20"
        >
          Lihat
        </button>
      </div>
    </div>
  );
}
