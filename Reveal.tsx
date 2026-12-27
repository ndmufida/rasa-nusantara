import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Pembungkus tata letak untuk blok konten.
 *
 * Sengaja tidak menyembunyikan konten lewat animasi berbasis guliran: teks dan
 * gambar harus selalu terlihat oleh pembaca layar, mode cetak, serta tangkapan
 * layar halaman penuh.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
