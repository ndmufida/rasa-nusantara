/**
 * Uji asap (smoke test) untuk situs Rasa Nusantara.
 *
 * Menjalankan aplikasi React yang sebenarnya di dalam jsdom, lalu memeriksa
 * perutean, katalog, keranjang, validasi formulir, dan penyusunan pesan WhatsApp.
 *
 * Jalankan dengan: node scripts/smoke.mjs
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import vm from "node:vm";
import { JSDOM } from "jsdom";

const workDir = mkdtempSync(path.join(tmpdir(), "rasa-smoke-"));
const bundlePath = path.join(workDir, "bundle.js");

execFileSync(
  "npx",
  [
    "esbuild",
    "scripts/smoke-entry.tsx",
    "--bundle",
    "--format=iife",
    "--global-name=SmokeApp",
    "--jsx=automatic",
    "--loader:.jpg=dataurl",
    '--define:process.env.NODE_ENV="development"',
    `--outfile=${bundlePath}`,
  ],
  { stdio: ["ignore", "ignore", "inherit"] },
);

const dom = new JSDOM(
  '<!doctype html><html lang="id"><body><div id="root"></div></body></html>',
  { url: "http://localhost/", runScripts: "outside-only", pretendToBeVisual: true },
);
const { window } = dom;
const { document } = window;

/* ------------------------- Perkakas & stub peramban ------------------------ */
window.scrollTo = () => {};
window.HTMLElement.prototype.scrollIntoView = () => {};
class StubIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
window.IntersectionObserver = StubIntersectionObserver;

const opened = [];
window.HTMLAnchorElement.prototype.click = function patchedClick() {
  opened.push(this.href);
};

const pageErrors = [];
window.addEventListener("error", (event) => pageErrors.push(String(event.message)));
window.addEventListener("unhandledrejection", (event) => pageErrors.push(String(event.reason)));

/* --------------------------------- Helpers -------------------------------- */
const failures = [];
let checks = 0;

function assert(condition, label, extra) {
  checks += 1;
  if (condition) {
    console.log(`  ok   ${label}`);
  } else {
    failures.push(label);
    console.log(`  FAIL ${label}${extra ? ` — ${extra}` : ""}`);
  }
}

const tick = (ms = 60) => new Promise((resolve) => setTimeout(resolve, ms));
const norm = (value) => (value ?? "").replace(/\s+/g, " ").trim();
const bodyText = () => norm(document.body.textContent);
const buttons = (scope = document) => Array.from(scope.querySelectorAll("button"));
const buttonByText = (scope, pattern) => buttons(scope).find((el) => pattern.test(norm(el.textContent)));
const buttonByLabel = (scope, pattern) =>
  buttons(scope).find((el) => pattern.test(el.getAttribute("aria-label") ?? ""));

function type(element, value) {
  if (!element) throw new Error("Elemen input tidak ditemukan.");
  const prototype =
    element instanceof window.HTMLTextAreaElement
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(prototype, "value").set.call(element, value);
  element.dispatchEvent(new window.Event("input", { bubbles: true }));
}

async function goto(hash) {
  window.location.hash = hash;
  await tick(90);
}

/* ---------------------------------- Uji ---------------------------------- */
async function run() {
  vm.runInContext(readFileSync(bundlePath, "utf8"), dom.getInternalVMContext(), {
    filename: "smoke-bundle.js",
  });
  const root = window.SmokeApp.mount(document.getElementById("root"));
  await tick(200);

  console.log("\nBeranda");
  assert(bodyText().includes("Hangatnya cita rasa Nusantara"), "judul hero tampil");
  assert(bodyText().includes("8 menu pilihan"), "label delapan menu pilihan tampil");
  assert(document.querySelectorAll("article").length === 4, "empat menu unggulan tampil");
  assert(!/2014/.test(bodyText()), "tidak memuat klaim tahun 2014");
  assert(
    Array.from(document.querySelectorAll("header a, footer a")).every(
      (anchor) => !/\b(login|masuk|daftar)\b/i.test(norm(anchor.textContent)),
    ),
    "navigasi bebas dari tautan login/daftar",
  );

  console.log("\nNavigasi seluler");
  buttonByLabel(document, /^Buka menu navigasi$/).click();
  await tick();
  assert(Boolean(document.getElementById("menu-mobile")), "panel navigasi seluler terbuka");
  window.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
  await tick();
  assert(!document.getElementById("menu-mobile"), "panel tertutup dengan tombol Escape");

  console.log("\nKatalog menu");
  await goto("#/menu");
  assert(document.title === "Menu — Rasa Nusantara", "judul dokumen diperbarui");
  assert(bodyText().includes("Delapan menu, satu dapur."), "judul halaman tampil");
  assert(
    document.querySelectorAll("article").length === 8,
    "katalog berisi tepat 8 produk",
    `ditemukan ${document.querySelectorAll("article").length}`,
  );
  assert(bodyText().includes("Menampilkan 8 dari 8 menu"), "penghitung katalog tampil");

  buttonByText(document, /^Camilan/).click();
  await tick();
  assert(document.querySelectorAll("article").length === 2, "filter Camilan menampilkan 2 produk");
  assert(!bodyText().includes("Nasi Ayam Bakar"), "filter Camilan menyembunyikan hidangan nasi");
  buttonByText(document, /^Semua/).click();
  await tick();
  assert(document.querySelectorAll("article").length === 8, "filter Semua mengembalikan 8 produk");

  console.log("\nKeranjang");
  const addButtons = buttons(document).filter((el) => /^Tambah ke Keranjang$/.test(norm(el.textContent)));
  assert(addButtons.length === 8, "delapan tombol tambah ke keranjang tersedia");
  addButtons[0].click();
  await tick(90);

  let stored = JSON.parse(window.localStorage.getItem("rasa-nusantara:keranjang:v1") ?? "[]");
  assert(
    stored.length === 1 && stored[0].id === "nasi-ayam-bakar" && stored[0].qty === 1,
    "produk pertama masuk ke keranjang dan tersimpan di localStorage",
    JSON.stringify(stored),
  );
  assert(
    Boolean(buttonByLabel(document, /^Buka keranjang, 1 item$/)),
    "lencana jumlah di header diperbarui",
  );
  assert(
    buttons(document).filter((el) => /^Tambah ke Keranjang$/.test(norm(el.textContent))).length === 7,
    "tombol produk berubah menjadi stepper setelah ditambahkan",
  );

  buttonByLabel(document, /^Buka keranjang/).click();
  await tick(90);
  const drawer = document.querySelector('[role="dialog"][aria-labelledby="judul-keranjang"]');
  assert(Boolean(drawer), "laci keranjang terbuka");
  assert(norm(drawer?.textContent).includes("Nasi Ayam Bakar"), "laci menampilkan item");
  assert(norm(drawer?.textContent).includes("Rp 22.000"), "laci menampilkan harga satuan");

  buttonByLabel(drawer, /^Tambah jumlah Nasi Ayam Bakar$/).click();
  await tick(90);
  assert(norm(drawer?.textContent).includes("Rp 44.000"), "jumlah naik menjadi 2, subtotal Rp 44.000");
  assert(
    Boolean(buttonByLabel(document, /^Buka keranjang, 2 item$/)),
    "lencana header mengikuti jumlah terbaru",
  );

  const closeButtons = Array.from(
    drawer.querySelectorAll('button[aria-label="Tutup keranjang"]'),
  );
  closeButtons.at(-1).click();
  await tick(90);
  assert(!document.querySelector('[role="dialog"][aria-labelledby="judul-keranjang"]'), "laci tertutup");

  console.log("\nPemesanan: validasi dan ringkasan");
  await goto("#/pesan");
  assert(bodyText().includes("Selesaikan pesanan Anda"), "judul halaman pemesanan tampil");
  assert(bodyText().includes("Ringkasan pesanan"), "ringkasan pesanan tampil");
  assert(bodyText().includes("Rp 44.000"), "subtotal Rp 44.000 tampil");

  const submitOrder = buttonByText(document, /^Kirim Pesanan via WhatsApp$/);
  submitOrder.click();
  await tick(110);
  assert(bodyText().includes("Periksa kembali data pemesan"), "ringkasan kesalahan tampil");
  assert(bodyText().includes("Nama wajib diisi."), "nama wajib diisi");
  assert(bodyText().includes("Nomor WhatsApp wajib diisi."), "nomor WhatsApp wajib diisi");
  assert(opened.length === 0, "WhatsApp tidak dibuka bila data belum lengkap");

  const nameInput = document.getElementById("nama-pemesan");
  const phoneInput = document.getElementById("nomor-whatsapp");
  type(nameInput, "Budi Santoso");
  type(phoneInput, "0812-3456-7890");
  await tick();
  assert(!bodyText().includes("Nama wajib diisi."), "pesan kesalahan nama hilang setelah diperbaiki");
  assert(
    !bodyText().includes("Nomor WhatsApp wajib diisi."),
    "pesan kesalahan nomor hilang setelah diperbaiki",
  );

  submitOrder.click();
  await tick(150);
  assert(opened.length === 1, "tautan WhatsApp pesanan ambil sendiri dibuat", `jumlah ${opened.length}`);
  if (opened.length >= 1) {
    const url = new URL(opened[0]);
    const message = url.searchParams.get("text") ?? "";
    assert(url.origin === "https://wa.me" && url.pathname === "/6281234567890", "tautan ke nomor contoh");
    assert(
      message.includes("Nasi Ayam Bakar — 2 porsi x Rp 22.000 = Rp 44.000"),
      "rincian item dan jumlah benar",
    );
    assert(message.includes("Subtotal: Rp 44.000"), "subtotal tercantum");
    assert(message.includes("Ongkos kirim: - (ambil sendiri)"), "baris ongkos kirim ambil sendiri");
    assert(message.includes("Total: Rp 44.000"), "total ambil sendiri benar");
    assert(message.includes("Metode: Ambil sendiri"), "metode ambil sendiri tercantum");
    assert(message.includes("Nama: Budi Santoso"), "nama pemesan tercantum");
    assert(message.includes("No. WhatsApp: +62 812-3456-7890"), "nomor WhatsApp ternormalisasi");
    assert(message.includes("Diambil di: Jl. Melati No. 12"), "alamat pengambilan tercantum");
  }
  assert(bodyText().includes("Pesan WhatsApp sudah disiapkan."), "konfirmasi penyusunan pesan tampil");

  console.log("\nPemesanan: pengantaran dan alamat");
  const deliveryRadio = document.querySelector(
    'input[name="metode-pengambilan"][value="delivery"]',
  );
  deliveryRadio.click();
  await tick(90);
  assert(Boolean(document.getElementById("alamat-pengiriman")), "kolom alamat muncul saat memilih Diantar");
  assert(bodyText().includes("Ongkos kirim (radius 5 km)"), "baris ongkos kirim tampil");
  assert(!bodyText().includes("Pesan WhatsApp sudah disiapkan."), "konfirmasi tersembunyi setelah data berubah");

  submitOrder.click();
  await tick(110);
  assert(
    bodyText().includes("Alamat pengiriman wajib diisi untuk metode diantar."),
    "alamat wajib diisi untuk pengantaran",
  );
  assert(opened.length === 1, "WhatsApp belum dibuka bila alamat kosong");

  const addressInput = document.getElementById("alamat-pengiriman");
  type(addressInput, "Jl. Melati");
  submitOrder.click();
  await tick(110);
  assert(bodyText().includes("Alamat terlalu singkat"), "alamat terlalu singkat ditolak");
  assert(opened.length === 1, "WhatsApp belum dibuka bila alamat tidak valid");

  type(addressInput, "Jl. Kenanga No. 8, RT 02/RW 05, Kel. Sukamaju, Bandung");
  await tick();
  assert(!bodyText().includes("Alamat terlalu singkat"), "kesalahan alamat hilang setelah diperbaiki");

  submitOrder.click();
  await tick(160);
  assert(opened.length === 2, "tautan WhatsApp pesanan pengantaran dibuat", `jumlah ${opened.length}`);
  if (opened.length >= 2) {
    const message = new URL(opened[1]).searchParams.get("text") ?? "";
    assert(message.includes("Ongkos kirim: Rp 7.000"), "ongkos kirim Rp 7.000 tercantum");
    assert(message.includes("Total: Rp 51.000"), "total pengantaran Rp 51.000 dihitung");
    assert(message.includes("Metode: Diantar"), "metode Diantar tercantum");
    assert(
      message.includes("Alamat: Jl. Kenanga No. 8, RT 02/RW 05, Kel. Sukamaju, Bandung"),
      "alamat pengiriman tercantum",
    );
  }

  console.log("\nPemesanan: ubah jumlah dan kosongkan");
  const summary = document.querySelector('aside[aria-labelledby="judul-ringkasan"]');
  buttonByLabel(summary, /^Tambah jumlah Nasi Ayam Bakar$/).click();
  await tick(90);
  assert(bodyText().includes("Rp 73.000"), "total diperbarui menjadi Rp 73.000 setelah jumlah ditambah");
  assert(
    Boolean(buttonByLabel(document, /^Buka keranjang, 3 item$/)),
    "lencana header menunjukkan 3 item",
  );
  assert(!bodyText().includes("Pesan WhatsApp sudah disiapkan."), "konfirmasi tersembunyi setelah jumlah berubah");

  buttonByText(summary, /^Kosongkan keranjang$/).click();
  await tick();
  buttonByText(summary, /^Ya, kosongkan$/).click();
  await tick(110);
  assert(bodyText().includes("Keranjang masih kosong"), "keranjang kosong menampilkan keadaan kosong");
  stored = JSON.parse(window.localStorage.getItem("rasa-nusantara:keranjang:v1") ?? "[]");
  assert(Array.isArray(stored) && stored.length === 0, "localStorage dikosongkan", JSON.stringify(stored));

  console.log("\nGaleri");
  await goto("#/galeri");
  const galleryButtons = document.querySelectorAll('button[aria-label^="Buka pratinjau"]');
  assert(
    galleryButtons.length === 14,
    "14 foto ilustrasi tampil",
    `ditemukan ${galleryButtons.length}`,
  );
  galleryButtons[0].click();
  await tick(110);
  let lightbox = document.querySelector('[role="dialog"][aria-label^="Pratinjau foto"]');
  assert(Boolean(lightbox), "pratinjau foto terbuka");
  assert(norm(lightbox?.textContent).includes("1 / 14"), "penghitung foto tampil");
  window.dispatchEvent(new window.KeyboardEvent("keydown", { key: "ArrowRight" }));
  await tick(110);
  lightbox = document.querySelector('[role="dialog"][aria-label^="Pratinjau foto"]');
  assert(norm(lightbox?.textContent).includes("2 / 14"), "tombol panah berpindah ke foto berikutnya");
  window.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape" }));
  await tick(110);
  assert(
    !document.querySelector('[role="dialog"][aria-label^="Pratinjau foto"]'),
    "pratinjau tertutup dengan Escape",
  );

  console.log("\nLokasi dan Tentang");
  await goto("#/lokasi");
  assert(bodyText().includes("Jl. Melati No. 12"), "alamat contoh tampil");
  assert(bodyText().includes("09.00 – 20.00 WIB"), "jam operasional tampil");

  await goto("#/tentang");
  assert(bodyText().includes("bukan usaha nyata"), "pernyataan UMKM fiktif tampil");
  assert(!/2014/.test(bodyText()), "tidak memuat klaim tahun 2014");
  assert(!/21 (menu|hidangan)/i.test(bodyText()), "tidak memuat klaim 21 menu");
  assert(!/8 (wilayah|daerah|provinsi)/i.test(bodyText()), "tidak memuat klaim 8 wilayah");
  assert(bodyText().includes("Katalog delapan menu"), "ruang lingkup proyek dijelaskan");

  console.log("\nKontak");
  await goto("#/kontak");
  assert(document.querySelectorAll("details").length === 5, "lima pertanyaan umum tampil");
  const contactSubmit = buttonByText(document, /^Kirim via WhatsApp$/);
  type(document.getElementById("kontak-nama"), "Siti Rahma");
  type(document.getElementById("kontak-whatsapp"), "12345");
  type(document.getElementById("kontak-pesan"), "Apakah bisa pesan untuk acara keluarga?");
  await tick();
  contactSubmit.click();
  await tick(110);
  assert(bodyText().includes("Nomor WhatsApp tidak valid"), "nomor tidak valid ditolak");
  assert(opened.length === 2, "WhatsApp belum dibuka saat nomor tidak valid");

  type(document.getElementById("kontak-whatsapp"), "62812 3456 7890");
  await tick();
  assert(!bodyText().includes("Nomor WhatsApp tidak valid"), "kesalahan nomor hilang setelah diperbaiki");
  contactSubmit.click();
  await tick(160);
  assert(opened.length === 3, "tautan pesan kontak dibuat", `jumlah ${opened.length}`);
  if (opened.length >= 3) {
    const url = new URL(opened[2]);
    const message = url.searchParams.get("text") ?? "";
    assert(url.pathname === "/6281234567890", "tautan kontak ke nomor contoh");
    assert(message.includes("Nama: Siti Rahma"), "nama pengirim tercantum");
    assert(message.includes("No. WhatsApp: +62 812-3456-7890"), "nomor pengirim ternormalisasi");
    assert(message.includes("Apakah bisa pesan untuk acara keluarga?"), "isi pesan tercantum");
  }

  console.log("\nRute tidak dikenal");
  await goto("#/tidak-ada");
  assert(bodyText().includes("Hangatnya cita rasa Nusantara"), "rute tidak dikenal kembali ke beranda");

  assert(pageErrors.length === 0, "tidak ada kesalahan runtime", pageErrors.join(" | "));

  root.unmount();
  dom.window.close();
}

run()
  .then(() => {
    console.log(`\n${checks - failures.length}/${checks} pemeriksaan lulus.`);
    if (failures.length > 0) {
      console.log("Pemeriksaan yang gagal:");
      for (const failure of failures) console.log(` - ${failure}`);
      process.exitCode = 1;
    }
  })
  .catch((error) => {
    console.error("\nUji asap berhenti karena kesalahan:", error);
    process.exitCode = 1;
  });
