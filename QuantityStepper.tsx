import { Minus, Plus, Trash } from "@/components/Icons";
import { cn } from "@/utils/cn";

type QuantityStepperProps = {
  value: number;
  onChange: (next: number) => void;
  /** Bila diisi, menekan tombol kurang saat jumlah 1 akan menghapus item. */
  onRemove?: () => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  /** Nama menu, dipakai untuk label aksesibilitas tombol. */
  label: string;
  className?: string;
};

export function QuantityStepper({
  value,
  onChange,
  onRemove,
  min = 1,
  max = 99,
  size = "md",
  label,
  className,
}: QuantityStepperProps) {
  const small = size === "sm";
  const atMin = value <= min;
  const atMax = value >= max;

  const buttonClass = cn(
    "grid place-items-center rounded-full text-charcoal-800 transition-colors duration-150 hover:bg-sand-200 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent",
    small ? "h-7 w-7" : "h-9 w-9",
  );

  const handleDecrement = () => {
    if (atMin) {
      if (onRemove) onRemove();
      return;
    }
    onChange(value - 1);
  };

  const handleIncrement = () => {
    if (atMax) return;
    onChange(value + 1);
  };

  return (
    <div
      role="group"
      aria-label={`Jumlah ${label}`}
      className={cn(
        "inline-flex items-center rounded-full border border-charcoal-900/15 bg-sand-50 p-1",
        className,
      )}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={atMin && !onRemove}
        aria-label={
          atMin && onRemove ? `Hapus ${label} dari keranjang` : `Kurangi jumlah ${label}`
        }
        className={buttonClass}
      >
        {atMin && onRemove ? (
          <Trash className={small ? "h-3.5 w-3.5" : "h-4 w-4"} />
        ) : (
          <Minus className={small ? "h-3.5 w-3.5" : "h-4 w-4"} />
        )}
      </button>
      <span
        className={cn(
          "text-center font-semibold tabular-nums text-charcoal-950",
          small ? "w-7 text-[0.8rem]" : "w-8 text-sm",
        )}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={handleIncrement}
        disabled={atMax}
        aria-label={`Tambah jumlah ${label}`}
        title={atMax ? `Maksimal ${max} per menu` : undefined}
        className={buttonClass}
      >
        <Plus className={small ? "h-3.5 w-3.5" : "h-4 w-4"} />
      </button>
    </div>
  );
}
