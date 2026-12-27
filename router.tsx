import { useEffect, useState, type AnchorHTMLAttributes } from "react";

export type Route = "beranda" | "tentang" | "menu" | "galeri" | "lokasi" | "kontak" | "pesan";

const ROUTE_BY_PATH: Record<string, Route> = {
  "/": "beranda",
  "/tentang": "tentang",
  "/menu": "menu",
  "/galeri": "galeri",
  "/lokasi": "lokasi",
  "/kontak": "kontak",
  "/pesan": "pesan",
};

export function normalizePath(hash: string): string {
  const raw = hash.replace(/^#/, "");
  const clean = raw.split("?")[0].split("&")[0].trim();
  if (!clean || clean === "/") return "/";
  const withSlash = clean.startsWith("/") ? clean : `/${clean}`;
  return withSlash.replace(/\/+$/, "") || "/";
}

export function pathToRoute(path: string): Route {
  return ROUTE_BY_PATH[path] ?? "beranda";
}

export function useRoute(): { route: Route; path: string } {
  const [path, setPath] = useState<string>(() =>
    typeof window === "undefined" ? "/" : normalizePath(window.location.hash),
  );

  useEffect(() => {
    const sync = () => setPath(normalizePath(window.location.hash));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return { route: pathToRoute(path), path };
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

/** Anchor internal berbasis hash (`#/menu`) agar situs tetap berfungsi sebagai berkas tunggal. */
export function Link({ to, children, onClick, ...rest }: LinkProps) {
  return (
    <a
      href={`#${to}`}
      onClick={(event) => {
        onClick?.(event);
        const modifiedClick =
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey;
        // Tautan ke halaman yang sedang dibuka: gulir kembali ke atas.
        if (!modifiedClick && normalizePath(window.location.hash) === to) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
