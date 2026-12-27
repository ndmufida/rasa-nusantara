import esCendol from "@/assets/products/es-cendol.jpg";
import esTehManis from "@/assets/products/es-teh-manis.jpg";
import klepon from "@/assets/products/klepon.jpg";
import nasiAyamBakar from "@/assets/products/nasi-ayam-bakar.jpg";
import nasiAyamGeprek from "@/assets/products/nasi-ayam-geprek.jpg";
import nasiLiwetSunda from "@/assets/products/nasi-liwet-sunda.jpg";
import nasiRendangSapi from "@/assets/products/nasi-rendang-sapi.jpg";
import pastelGoreng from "@/assets/products/pastel-goreng.jpg";

export type CategoryId = "nasi" | "camilan" | "minuman";

export type Category = {
  id: CategoryId;
  label: string;
};

export const CATEGORIES: Category[] = [
  { id: "nasi", label: "Nasi" },
  { id: "camilan", label: "Camilan" },
  { id: "minuman", label: "Minuman" },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = {
  nasi: "Nasi",
  camilan: "Camilan",
  minuman: "Minuman",
};

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  /** Harga dalam Rupiah. */
  price: number;
  /** Satuan jual, mis. "porsi", "pcs", "kotak (isi 10)", "gelas". */
  unit: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  featured?: boolean;
};

/** Batas jumlah per menu di keranjang. */
export const MAX_QTY = 20;

/**
 * Katalog Rasa Nusantara: TEPAT delapan menu.
 * Empat hidangan nasi, dua camilan, dan dua minuman.
 * Harga dan deskripsi merupakan contoh untuk proyek akademik.
 */
export const PRODUCTS: Product[] = [
  {
    id: "nasi-ayam-bakar",
    name: "Nasi Ayam Bakar",
    category: "nasi",
    price: 22000,
    unit: "porsi",
    description:
      "Nasi putih hangat dengan ayam bakar berbumbu kecap manis, ditemani lalapan segar dan sambal korek.",
    image: nasiAyamBakar,
    imageAlt: "Ilustrasi nasi ayam bakar dengan lalapan hijau dan sambal",
    tags: ["Bumbu kecap"],
    featured: true,
  },
  {
    id: "nasi-rendang-sapi",
    name: "Nasi Rendang Sapi",
    category: "nasi",
    price: 28000,
    unit: "porsi",
    description:
      "Nasi putih dengan rendang sapi berbumbu rempah yang dimasak perlahan hingga empuk dan meresap.",
    image: nasiRendangSapi,
    imageAlt: "Ilustrasi nasi rendang sapi dengan sambal merah",
    tags: ["Bumbu rendang"],
    featured: true,
  },
  {
    id: "nasi-ayam-geprek",
    name: "Nasi Ayam Geprek",
    category: "nasi",
    price: 20000,
    unit: "porsi",
    description:
      "Ayam goreng berbalut tepung yang digeprek bersama sambal pedas, disajikan dengan nasi putih dan lalapan.",
    image: nasiAyamGeprek,
    imageAlt: "Ilustrasi nasi ayam geprek dengan sambal dan lalapan",
    tags: ["Pedas"],
    featured: true,
  },
  {
    id: "nasi-liwet-sunda",
    name: "Nasi Liwet Sunda",
    category: "nasi",
    price: 24000,
    unit: "porsi",
    description:
      "Nasi liwet gurih yang dimasak dengan kaldu dan daun rempah, disajikan bersama tahu, tempe, dan sambal.",
    image: nasiLiwetSunda,
    imageAlt: "Ilustrasi nasi liwet Sunda dengan aneka lauk di atas daun pisang",
    tags: ["Gurih"],
  },
  {
    id: "pastel-goreng",
    name: "Pastel Goreng",
    category: "camilan",
    price: 4000,
    unit: "pcs",
    description:
      "Pastel goreng renyah berisi tumisan sayur dan telur, cocok untuk camilan atau pelengkap makan.",
    image: pastelGoreng,
    imageAlt: "Ilustrasi pastel goreng keemasan yang renyah",
    tags: ["Gorengan"],
  },
  {
    id: "klepon",
    name: "Klepon",
    category: "camilan",
    price: 15000,
    unit: "kotak (isi 10)",
    description:
      "Bola ketan pandan berisi gula merah yang lumer, dibalut kelapa parut. Dijual per kotak isi 10 butir.",
    image: klepon,
    imageAlt: "Ilustrasi klepon hijau berbalut kelapa parut di atas piring",
    tags: ["Manis"],
  },
  {
    id: "es-cendol",
    name: "Es Cendol",
    category: "minuman",
    price: 8000,
    unit: "gelas",
    description:
      "Cendol pandan, santan, dan gula merah cair yang disajikan dingin dengan es serut.",
    image: esCendol,
    imageAlt: "Ilustrasi es cendol dalam gelas kaca dengan santan dan gula merah",
    tags: ["Dingin"],
    featured: true,
  },
  {
    id: "es-teh-manis",
    name: "Es Teh Manis",
    category: "minuman",
    price: 5000,
    unit: "gelas",
    description: "Teh seduh manis dengan es batu, penutup makan yang sederhana dan menyegarkan.",
    image: esTehManis,
    imageAlt: "Ilustrasi es teh manis dalam gelas kaca berisi es batu",
    tags: ["Dingin"],
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((product) => [product.id, product]),
);

export const CATEGORY_COUNTS: Record<CategoryId, number> = {
  nasi: 0,
  camilan: 0,
  minuman: 0,
};

for (const product of PRODUCTS) {
  CATEGORY_COUNTS[product.category] += 1;
}

export const FEATURED_PRODUCTS: Product[] = PRODUCTS.filter((product) => product.featured);
