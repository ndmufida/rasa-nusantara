import { useState } from "react";
import { buttonStyles } from "@/components/Button";
import { ArrowRight, Bag, Info } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, CATEGORY_COUNTS, PRODUCTS, type CategoryId } from "@/data/products";
import { formatRupiah } from "@/lib/format";
import { Link } from "@/lib/router";
import { useCart } from "@/store/cart";
import { cn } from "@/utils/cn";

type Filter = CategoryId | "semua";

const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: "semua", label: "Semua", count: PRODUCTS.length },
  ...CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    count: CATEGORY_COUNTS[category.id],
  })),
];

export function Products() {
  const [filter, setFilter] = useState<Filter>("semua");
  const { count, subtotal, openDrawer } = useCart();

  const visible = filter === "semua" ? PRODUCTS : PRODUCTS.filter((product) => product.category === filter);
  const activeLabel = FILTERS.find((item) => item.id === filter)?.label ?? "Semua";

  return (
    <>
      <PageHeader
        eyebrow="Katalog Menu"
        title={
          <>
            Delapan menu, <em className="italic text-sand-700">satu dapur</em>.
          </>
        }
        lead="Pilih kategori, tambahkan menu ke keranjang, dan atur jumlahnya sesuai kebutuhan. Semua harga dalam Rupiah."
      />

      <section className="wrap py-10 md:py-14">
        <div className="flex flex-col gap-5 border-b border-charcoal-900/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="Filter kategori menu"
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
            Menampilkan <span className="font-semibold text-charcoal-900">{visible.length}</span> dari{" "}
            {PRODUCTS.length} menu · {activeLabel}
          </p>
        </div>

        <div key={filter} className="mt-8 grid animate-fade-in gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-charcoal-900/10 bg-sand-100 p-5 text-sm leading-relaxed text-charcoal-600 sm:flex-row sm:items-start">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-charcoal-500" />
          <p>
            Foto dan deskripsi menu merupakan ilustrasi untuk keperluan proyek akademik. Harga belum
            termasuk ongkos kirim. Untuk jumlah besar, tambahkan beberapa kali di keranjang lalu
            tuliskan kebutuhan Anda pada catatan pesanan.
          </p>
        </div>

        {count > 0 ? (
          <div className="mt-8 hidden flex-col gap-4 rounded-[1.6rem] bg-charcoal-950 p-5 text-sand-100 sm:flex-row sm:items-center sm:justify-between lg:flex">
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-100/10 text-sand-100">
                <Bag className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{count} item di keranjang</p>
                <p className="text-xs text-sand-200/70">Subtotal {formatRupiah(subtotal)}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openDrawer}
                className={buttonStyles("outlineLight", "md")}
              >
                Lihat Keranjang
              </button>
              <Link to="/pesan" className={buttonStyles("light", "md")}>
                Lanjut ke Pemesanan
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : null}
      </section>
    </>
  );
}
