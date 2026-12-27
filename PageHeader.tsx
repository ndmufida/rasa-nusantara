import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
};

/** Kepala halaman untuk semua halaman selain beranda. */
export function PageHeader({ eyebrow, title, lead, children }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-charcoal-900/10 bg-sand-100">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-28 hidden h-80 w-80 rounded-full border border-charcoal-900/10 md:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-10 hidden h-40 w-40 rounded-full border border-charcoal-900/10 md:block"
      />
      <div className="wrap relative py-12 md:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.15rem,5vw,3.6rem)] font-normal leading-[1.05] tracking-[-0.02em] text-charcoal-950">
          {title}
        </h1>
        {lead ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal-600 md:text-lg">{lead}</p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
