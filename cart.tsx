import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { MAX_QTY, PRODUCT_MAP, type Product } from "@/data/products";

const STORAGE_KEY = "rasa-nusantara:keranjang:v1";

export type CartLine = { id: string; qty: number };

export type CartEntry = {
  product: Product;
  qty: number;
  lineTotal: number;
};

export type CartToast = { id: number; message: string };

type CartValue = {
  lines: CartLine[];
  entries: CartEntry[];
  count: number;
  subtotal: number;
  qtyOf: (id: string) => number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toast: CartToast | null;
  dismissToast: () => void;
};

const CartContext = createContext<CartValue | null>(null);

/** Membersihkan data keranjang dari penyimpanan lokal: hanya id menu valid dengan jumlah 1..MAX_QTY. */
function sanitize(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return [];
  const result: CartLine[] = [];

  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    const { id, qty } = raw as { id?: unknown; qty?: unknown };
    if (typeof id !== "string" || !PRODUCT_MAP[id]) continue;
    if (typeof qty !== "number" || !Number.isFinite(qty)) continue;

    const safeQty = Math.min(MAX_QTY, Math.max(1, Math.round(qty)));
    const existing = result.find((line) => line.id === id);
    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + safeQty);
    else result.push({ id, qty: safeQty });
  }

  return result;
}

function readStorage(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => readStorage());
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<CartToast | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* penyimpanan lokal tidak tersedia — keranjang tetap berfungsi selama sesi */
    }
  }, [lines]);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const add = useCallback(
    (id: string, qty = 1) => {
      const product = PRODUCT_MAP[id];
      if (!product) return;
      const amount = Math.max(1, Math.round(qty));

      setLines((previous) => {
        const found = previous.find((line) => line.id === id);
        if (found) {
          return previous.map((line) =>
            line.id === id ? { ...line, qty: Math.min(MAX_QTY, line.qty + amount) } : line,
          );
        }
        return [...previous, { id, qty: Math.min(MAX_QTY, amount) }];
      });

      showToast(`${product.name} ditambahkan ke keranjang.`);
    },
    [showToast],
  );

  const setQty = useCallback((id: string, qty: number) => {
    setLines((previous) => {
      if (qty <= 0) return previous.filter((line) => line.id !== id);
      const safeQty = Math.min(MAX_QTY, Math.round(qty));
      return previous.map((line) => (line.id === id ? { ...line, qty: safeQty } : line));
    });
  }, []);

  const remove = useCallback(
    (id: string) => {
      const product = PRODUCT_MAP[id];
      setLines((previous) => previous.filter((line) => line.id !== id));
      if (product) showToast(`${product.name} dihapus dari keranjang.`);
    },
    [showToast],
  );

  const clear = useCallback(() => {
    setLines([]);
    showToast("Keranjang dikosongkan.");
  }, [showToast]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const value = useMemo<CartValue>(() => {
    const entries: CartEntry[] = lines.flatMap((line) => {
      const product = PRODUCT_MAP[line.id];
      if (!product) return [];
      return [{ product, qty: line.qty, lineTotal: product.price * line.qty }];
    });

    return {
      lines,
      entries,
      count: lines.reduce((total, line) => total + line.qty, 0),
      subtotal: entries.reduce((total, entry) => total + entry.lineTotal, 0),
      qtyOf: (id: string) => lines.find((line) => line.id === id)?.qty ?? 0,
      add,
      setQty,
      remove,
      clear,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      toast,
      dismissToast,
    };
  }, [lines, add, setQty, remove, clear, isDrawerOpen, openDrawer, closeDrawer, toast, dismissToast]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart harus dipakai di dalam CartProvider.");
  return context;
}
