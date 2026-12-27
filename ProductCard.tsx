import { buttonStyles } from "@/components/Button";
import { Plus } from "@/components/Icons";
import { QuantityStepper } from "@/components/QuantityStepper";
import { CATEGORY_LABEL, MAX_QTY, type Product } from "@/data/products";
import { formatRupiah } from "@/lib/format";
import { useCart } from "@/store/cart";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { add, setQty, remove, qtyOf } = useCart();
  const qty = qtyOf(product.id);
  const primaryTag = product.tags[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-charcoal-900/10 bg-cream transition-all duration-300 hover:-translate-y-1 hover:border-charcoal-900/20 hover:shadow-[0_22px_45px_-28px_rgba(28,25,22,0.55)]">
      <div className="relative overflow-hidden bg-sand-200">
        <img
          src={product.image}
          alt={product.imageAlt}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-sand-50/92 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-charcoal-700 backdrop-blur-sm">
          {CATEGORY_LABEL[product.category]}
        </span>
        {primaryTag ? (
          <span className="absolute right-3 top-3 rounded-full bg-charcoal-950/80 px-2.5 py-1 text-[0.62rem] font-medium tracking-wide text-sand-100 backdrop-blur-sm">
            {primaryTag}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.32rem] font-medium leading-tight text-charcoal-950">
          {product.name}
        </h3>

        <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-base font-bold tabular-nums text-charcoal-950">
            {formatRupiah(product.price)}
          </span>
          <span className="text-xs text-charcoal-500">/ {product.unit}</span>
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-500">{product.description}</p>

        <div className="mt-5">
          {qty === 0 ? (
            <button
              type="button"
              onClick={() => add(product.id)}
              className={buttonStyles("dark", "md", "w-full")}
            >
              <Plus className="h-4 w-4" />
              Tambah ke Keranjang
            </button>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <QuantityStepper
                value={qty}
                max={MAX_QTY}
                onChange={(next) => setQty(product.id, next)}
                onRemove={() => remove(product.id)}
                label={product.name}
              />
              <span className="text-right text-xs font-semibold tabular-nums text-charcoal-700">
                {formatRupiah(product.price * qty)}
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
