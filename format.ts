import { ADDRESS_ONE_LINE, SITE } from "@/data/site";

/** Memformat angka menjadi Rupiah, mis. 22000 -> "Rp 22.000". */
export function formatRupiah(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  const sign = safe < 0 ? "-" : "";
  return `${sign}Rp ${Math.abs(safe).toLocaleString("id-ID")}`;
}

/**
 * Menormalkan nomor WhatsApp Indonesia menjadi format 628xxxxxxxxx.
 * Menerima "0812-3456-7890", "+62 812 3456 7890", atau "81234567890".
 * Mengembalikan `null` bila nomor tidak valid.
 */
export function normalizePhone(input: string): string | null {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("62")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = digits.slice(1);
  if (!/^8\d{7,11}$/.test(digits)) return null;
  return `62${digits}`;
}

/** 6281234567890 -> "+62 812-3456-7890" */
export function formatPhoneDisplay(msisdn: string): string {
  let digits = msisdn.replace(/\D/g, "");
  if (digits.startsWith("62")) digits = digits.slice(2);
  const groups = [digits.slice(0, 3), digits.slice(3, 7), digits.slice(7)].filter(Boolean);
  return `+62 ${groups.join("-")}`;
}

/** Tautan wa.me dengan pesan yang sudah di-encode. */
export function buildWhatsAppUrl(message: string, phone: string = SITE.whatsapp.e164): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Membuka tautan eksternal di tab baru tanpa diblokir pemblokir pop-up. */
export function openExternal(url: string): void {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/* ------------------------------- Validasi -------------------------------- */

export function validateName(value: string): string | null {
  const name = value.trim().replace(/\s+/g, " ");
  if (!name) return "Nama wajib diisi.";
  if (name.length < 2) return "Nama minimal 2 karakter.";
  if (name.length > 60) return "Nama maksimal 60 karakter.";
  if (!/^[A-Za-zÀ-ÿ.'\- ]+$/.test(name)) {
    return "Nama hanya boleh berisi huruf, spasi, titik, atau tanda hubung.";
  }
  return null;
}

export function validatePhoneInput(value: string): string | null {
  if (!value.trim()) return "Nomor WhatsApp wajib diisi.";
  if (!normalizePhone(value)) return "Nomor WhatsApp tidak valid. Contoh: 0812-3456-7890.";
  return null;
}

export function validateAddress(value: string): string | null {
  const address = value.trim();
  if (!address) return "Alamat pengiriman wajib diisi untuk metode diantar.";
  if (address.length < 15) {
    return "Alamat terlalu singkat. Tuliskan nama jalan, nomor rumah, RT/RW, dan kelurahan.";
  }
  if (address.length > 300) return "Alamat maksimal 300 karakter.";
  if (!/[A-Za-z]/.test(address)) return "Alamat harus memuat nama jalan atau tempat.";
  if (!/\d/.test(address)) {
    return "Cantumkan nomor rumah, RT/RW, atau kode pos agar kurir mudah menemukan alamat.";
  }
  return null;
}

export function validateMessage(value: string): string | null {
  const message = value.trim();
  if (!message) return "Pesan wajib diisi.";
  if (message.length < 10) return "Pesan terlalu singkat. Tuliskan pertanyaan Anda dengan jelas.";
  if (message.length > 600) return "Pesan maksimal 600 karakter.";
  return null;
}

/* --------------------------- Pesan WhatsApp ------------------------------ */

export type OrderMessageInput = {
  items: { name: string; qty: number; price: number; unit: string }[];
  customerName: string;
  phone: string;
  method: "pickup" | "delivery";
  address?: string;
  note?: string;
  subtotal: number;
  shipping: number;
  total: number;
};

/** Menyusun pesan pesanan berbahasa Indonesia yang siap dikirim ke WhatsApp. */
export function buildOrderMessage(input: OrderMessageInput): string {
  const lines: string[] = ["Halo Rasa Nusantara, saya ingin memesan:", ""];

  input.items.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.name} — ${item.qty} ${item.unit} x ${formatRupiah(item.price)} = ${formatRupiah(
        item.qty * item.price,
      )}`,
    );
  });

  lines.push("");
  lines.push(`Subtotal: ${formatRupiah(input.subtotal)}`);
  lines.push(
    input.method === "delivery"
      ? `Ongkos kirim: ${formatRupiah(input.shipping)}`
      : "Ongkos kirim: - (ambil sendiri)",
  );
  lines.push(`Total: ${formatRupiah(input.total)}`);
  lines.push("");
  lines.push(`Metode: ${input.method === "delivery" ? "Diantar" : "Ambil sendiri"}`);
  lines.push(`Nama: ${input.customerName}`);
  lines.push(`No. WhatsApp: ${input.phone}`);
  if (input.method === "delivery") {
    lines.push(`Alamat: ${input.address ?? ""}`);
  } else {
    lines.push(`Diambil di: ${ADDRESS_ONE_LINE}`);
  }
  if (input.note) lines.push(`Catatan: ${input.note}`);
  lines.push("");
  lines.push("Mohon konfirmasi ketersediaan dan waktu pesanan. Terima kasih.");

  return lines.join("\n");
}

export function buildContactMessage(input: { name: string; phone: string; message: string }): string {
  return [
    "Halo Rasa Nusantara, saya ingin bertanya.",
    "",
    `Nama: ${input.name}`,
    `No. WhatsApp: ${input.phone}`,
    "Pesan:",
    input.message,
    "",
    "Terima kasih.",
  ].join("\n");
}
