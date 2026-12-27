import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";

type LogoProps = {
  variant?: "dark" | "light";
  onClick?: () => void;
  className?: string;
};

export function Logo({ variant = "dark", onClick, className }: LogoProps) {
  const light = variant === "light";

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Rasa Nusantara — kembali ke beranda"
      className={cn("group inline-flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3", className)}
    >
      <span
        aria-hidden
        className={cn(
          "grid h-9 w-9 place-items-center rounded-full font-display text-[1.2rem] leading-none transition-transform duration-300 group-hover:-rotate-6 sm:h-10 sm:w-10 sm:text-[1.3rem]",
          light ? "bg-sand-100 text-charcoal-950" : "bg-charcoal-950 text-sand-100",
        )}
      >
        R
      </span>
      <span className="flex min-w-0 flex-col">
        <span
          className={cn(
            "whitespace-nowrap font-display text-[1.04rem] font-semibold leading-none tracking-[-0.01em] sm:text-[1.1rem]",
            light ? "text-sand-50" : "text-charcoal-950",
          )}
        >
          Rasa Nusantara
        </span>
        <span
          className={cn(
            "mt-[5px] hidden whitespace-nowrap text-[0.5rem] font-semibold uppercase leading-none tracking-[0.2em] min-[380px]:block sm:text-[0.56rem] sm:tracking-[0.26em]",
            light ? "text-sand-300/80" : "text-charcoal-500",
          )}
        >
          Masakan Rumahan
        </span>
      </span>
    </Link>
  );
}
