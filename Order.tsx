import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { buttonStyles } from "@/components/Button";
import { TextArea, TextField } from "@/components/Field";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bag,
  Check,
  Clock,
  MapPin,
  Store,
  Trash,
  Truck,
  WhatsApp,
} from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { QuantityStepper } from "@/components/QuantityStepper";
import { MAX_QTY } from "@/data/products";
import { SITE, SITE_HOURS_SHORT } from "@/data/site";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  formatPhoneDisplay,
  formatRupiah,
  normalizePhone,
  openExternal,
  validateAddress,
  validateName,
  validatePhoneInput,
} from "@/lib/format";
import { Link } from "@/lib/router";
import { useCart } from "@/store/cart";
import { cn } from "@/utils/cn";

type Method = "pickup" | "delivery";
type FieldKey = "name" | "phone" | "address";

const FIELD_IDS: Record<FieldKey, string> = {
  name: "nama-pemesan",
  phone: "nomor-whatsapp",
  address: "alamat-pengiriman",
};

function MethodOption({
  value,
  current,
  onSelect,
  title,
  price,
  description,
  icon,
}: {
  value: Method;
  current: Method;
  onSelect: (value: Method) => void;
  title: string;
  price: string;
  description: string;
  icon: ReactNode;
}) {
  const selected = value === current;

  return (
    <label
      className={cn(
        "relative flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-all duration-200 focus-within:ring-2 focus-within:ring-charcoal-900/25 md:p-5",
        selected
          ? "border-charcoal-950 bg-cream shadow-[0_16px_34px_-26px_rgba(28,25,22,0.65)]"
          : "border-charcoal-900/12 bg-cream/60 hover:border-charcoal-900/30",
      )}
    >
      <input
        type="radio"
        name="metode-pengambilan"
        value={value}
        checked={selected}
        onChange={() => onSelect(value)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors",
          selected ? "border-charcoal-950 bg-charcoal-950" : "border-charcoal-900/30",
        )}
      >
        {selected ? <span className="h-2 w-2 rounded-full bg-sand-100" /> : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="flex items-center gap-2 text-sm font-semibold text-charcoal-950">
            {icon}
            {title}
          </span>
          <span className="text-sm font-semibold text-charcoal-800">{price}</span>
        </span>
        <span className="mt-2 block text-xs leading-relaxed text-charcoal-500 md:text-[0.8rem]">
          {description}
        </span>
      </span>
    </label>
  );
}

export function Order() {
  const { entries, count, subtotal, setQty, remove, clear } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<Method>("pickup");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [sent, setSent] = useState(false);
  const [confirmingClear, setConfirmingClear] = useState(false);

  const errors = useMemo<Record<FieldKey, string | null>>(
    () => ({
      name: validateName(name),
      phone: validatePhoneInput(phone),
      address: method === "delivery" ? validateAddress(address) : null,
    }),
    [name, phone, address, method],
  );

  const hasErrors = Boolean(errors.name || errors.phone || errors.address);
  const shipping = method === "delivery" ? SITE.delivery.fee : 0;
  const total = subtotal + shipping;

  useEffect(() => {
    setSent(false);
  }, [name, phone, method, address, note, subtotal, count]);

  const waUrl = useMemo(() => {
    if (entries.length === 0 || hasErrors) return null;
    const normalized = normalizePhone(phone);
    if (!normalized) return null;

    const message = buildOrderMessage({
      items: entries.map((entry) => ({
        name: entry.product.name,
        qty: entry.qty,
        price: entry.product.price,
        unit: entry.product.unit,
      })),
      customerName: name.trim().replace(/\s+/g, " "),
      phone: formatPhoneDisplay(normalized),
      method,
      address: address.trim(),
      note: note.trim(),
      subtotal,
      shipping,
      total,
    });

    return buildWhatsAppUrl(message);
  }, [entries, hasErrors, name, phone, method, address, note, subtotal, shipping, total]);

  const showError = (key: FieldKey) => (attempted || touched[key] ? errors[key] : null);
  const showErrorSummary = attempted && hasErrors;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);

    const order: FieldKey[] = ["name", "phone", "address"];
    const firstInvalid = order.find((key) => errors[key]);
    if (firstInvalid) {
      const field = document.getElementById(FIELD_IDS[firstInvalid]);
      field?.focus({ preventScroll: true });
      field?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (waUrl) {
      setSent(true);
      openExternal(waUrl);
    }
  }

  function handleClear() {
    clear();
    setConfirmingClear(false);
    setAttempted(false);
    setTouched({});
  }

  return (
    <>
      <PageHeader
        eyebrow="Pemesanan"
        title="Selesaikan pesanan Anda"
        lead="Lengkapi data pemesan, pilih metode pengambilan, lalu kirim ringkasan pesanan melalui WhatsApp."
      />

      <section className="wrap py-12 md:py-16">
        {entries.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-[2rem] border border-charcoal-900/10 bg-cream px-6 py-14 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sand-100 text-charcoal-600">
              <Bag className="h-7 w-7" />
            </span>
            <h2 className="mt-6 font-display text-[2rem] leading-tight text-charcoal-950">
              Keranjang masih kosong
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-charcoal-500">
              Tambahkan menu pilihan Anda terlebih dahulu, lalu kembali ke halaman ini untuk
              melengkapi data pemesan.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/menu" className={buttonStyles("dark", "lg")}>
                Lihat Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/" className={buttonStyles("outlineDark", "lg")}>
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-start lg:gap-10"
          >
            {/* ----------------------------------------------------- Kolom formulir */}
            <div className="space-y-6">
              {/* 1. Data pemesan */}
              <section
                aria-labelledby="judul-data-pemesan"
                className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6 md:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand-200 font-display text-[0.95rem] leading-none text-charcoal-800">
                    1
                  </span>
                  <div>
                    <h2
                      id="judul-data-pemesan"
                      className="font-display text-[1.55rem] leading-none text-charcoal-950"
                    >
                      Data pemesan
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                      Kami hanya memerlukan nama dan nomor WhatsApp untuk menghubungi Anda.
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <TextField
                    id={FIELD_IDS.name}
                    label="Nama lengkap"
                    required
                    value={name}
                    onChange={setName}
                    onBlur={() => setTouched((previous) => ({ ...previous, name: true }))}
                    error={showError("name")}
                    placeholder="Contoh: Siti Rahma"
                    autoComplete="name"
                    maxLength={60}
                  />
                  <TextField
                    id={FIELD_IDS.phone}
                    label="Nomor WhatsApp"
                    required
                    value={phone}
                    onChange={(value) => setPhone(value.replace(/[^\d\s()+-]/g, ""))}
                    onBlur={() => setTouched((previous) => ({ ...previous, phone: true }))}
                    error={showError("phone")}
                    hint="Boleh diawali 0 atau 62. Contoh: 0812-3456-7890."
                    placeholder="0812-3456-7890"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={18}
                  />
                </div>
              </section>

              {/* 2. Metode pengambilan */}
              <section
                aria-labelledby="judul-metode"
                className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6 md:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand-200 font-display text-[0.95rem] leading-none text-charcoal-800">
                    2
                  </span>
                  <div>
                    <h2
                      id="judul-metode"
                      className="font-display text-[1.55rem] leading-none text-charcoal-950"
                    >
                      Metode pengambilan
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                      Ambil sendiri di lokasi atau minta pesanan diantar ke alamat Anda.
                    </p>
                  </div>
                </div>

                <div
                  role="radiogroup"
                  aria-labelledby="judul-metode"
                  className="mt-6 grid gap-3 sm:grid-cols-2"
                >
                  <MethodOption
                    value="pickup"
                    current={method}
                    onSelect={setMethod}
                    title="Ambil sendiri"
                    price="Gratis"
                    description={`Ambil di ${SITE.address.short}. ${SITE_HOURS_SHORT}.`}
                    icon={<Store className="h-4 w-4 text-charcoal-600" />}
                  />
                  <MethodOption
                    value="delivery"
                    current={method}
                    onSelect={setMethod}
                    title="Diantar"
                    price={`Ongkir ${formatRupiah(SITE.delivery.fee)}`}
                    description={`Untuk alamat dalam radius ${SITE.delivery.radiusKm} km. Alamat di luar radius dikonfirmasi melalui WhatsApp.`}
                    icon={<Truck className="h-4 w-4 text-charcoal-600" />}
                  />
                </div>

                {method === "delivery" ? (
                  <div className="mt-6 animate-fade-up">
                    <TextArea
                      id={FIELD_IDS.address}
                      label="Alamat pengiriman"
                      required
                      value={address}
                      onChange={setAddress}
                      onBlur={() => setTouched((previous) => ({ ...previous, address: true }))}
                      error={showError("address")}
                      hint="Sertakan nama jalan, nomor rumah, RT/RW, kelurahan, dan patokan bila ada."
                      placeholder="Contoh: Jl. Kenanga No. 8, RT 02/RW 05, Kel. Sukamaju, Bandung (dekat masjid)."
                      rows={4}
                      maxLength={300}
                      autoComplete="street-address"
                    />
                  </div>
                ) : null}
              </section>

              {/* 3. Catatan */}
              <section
                aria-labelledby="judul-catatan"
                className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6 md:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand-200 font-display text-[0.95rem] leading-none text-charcoal-800">
                    3
                  </span>
                  <div>
                    <h2
                      id="judul-catatan"
                      className="font-display text-[1.55rem] leading-none text-charcoal-950"
                    >
                      Catatan pesanan
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-500">
                      Opsional. Tuliskan permintaan khusus, misalnya sambal dipisah atau tanpa
                      lalapan.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <TextArea
                    id="catatan-pesanan"
                    label="Catatan"
                    value={note}
                    onChange={setNote}
                    hint="Maksimal 200 karakter."
                    placeholder="Contoh: Sambal dipisah, tanpa lalapan."
                    rows={3}
                    maxLength={200}
                  />
                </div>
              </section>
            </div>

            {/* ----------------------------------------------------- Ringkasan */}
            <aside
              aria-labelledby="judul-ringkasan"
              className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6 md:p-7 lg:sticky lg:top-24"
            >
              <div className="flex items-center justify-between gap-4">
                <h2
                  id="judul-ringkasan"
                  className="font-display text-[1.55rem] leading-none text-charcoal-950"
                >
                  Ringkasan pesanan
                </h2>
                <span className="shrink-0 rounded-full bg-sand-200 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-charcoal-600">
                  {count} item
                </span>
              </div>

              <ul className="mt-5 divide-y divide-charcoal-900/8 border-y border-charcoal-900/8">
                {entries.map((entry) => (
                  <li key={entry.product.id} className="flex gap-3 py-3.5">
                    <img
                      src={entry.product.image}
                      alt=""
                      width={64}
                      height={64}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-xl bg-sand-200 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold leading-snug text-charcoal-950">
                          {entry.product.name}
                        </p>
                        <p className="shrink-0 text-sm font-semibold tabular-nums text-charcoal-950">
                          {formatRupiah(entry.lineTotal)}
                        </p>
                      </div>
                      <p className="mt-0.5 text-xs text-charcoal-500">
                        {formatRupiah(entry.product.price)} / {entry.product.unit}
                      </p>
                      <div className="mt-2.5">
                        <QuantityStepper
                          size="sm"
                          value={entry.qty}
                          max={MAX_QTY}
                          onChange={(next) => setQty(entry.product.id, next)}
                          onRemove={() => remove(entry.product.id)}
                          label={entry.product.name}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-2.5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-charcoal-500">Subtotal</dt>
                  <dd className="font-semibold tabular-nums text-charcoal-950">
                    {formatRupiah(subtotal)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-charcoal-500">
                    {method === "delivery"
                      ? `Ongkos kirim (radius ${SITE.delivery.radiusKm} km)`
                      : "Ambil sendiri"}
                  </dt>
                  <dd className="font-semibold tabular-nums text-charcoal-950">
                    {method === "delivery" ? formatRupiah(shipping) : "Gratis"}
                  </dd>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-charcoal-900/10 pt-3.5">
                  <dt className="text-sm font-semibold text-charcoal-900">Total</dt>
                  <dd className="font-display text-[1.75rem] font-semibold leading-none tabular-nums text-charcoal-950">
                    {formatRupiah(total)}
                  </dd>
                </div>
              </dl>

              <p className="mt-2.5 text-xs leading-relaxed text-charcoal-500">
                Total belum termasuk biaya lain di luar radius pengantaran. Pembayaran dikonfirmasi
                penjual melalui WhatsApp.
              </p>

              {showErrorSummary ? (
                <div
                  role="alert"
                  className="mt-5 rounded-2xl border border-bara-500/25 bg-bara-100/60 p-4 text-xs leading-relaxed text-bara-600"
                >
                  <p className="flex items-start gap-2 font-semibold">
                    <AlertCircle className="mt-px h-4 w-4 shrink-0" />
                    Periksa kembali data pemesan:
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {(["name", "phone", "address"] as FieldKey[])
                      .filter((key) => errors[key])
                      .map((key) => (
                        <li key={key}>{errors[key]}</li>
                      ))}
                  </ul>
                </div>
              ) : null}

              <button type="submit" className={buttonStyles("dark", "lg", "mt-6 w-full")}>
                <WhatsApp className="h-[1.1rem] w-[1.1rem]" />
                Kirim Pesanan via WhatsApp
              </button>

              {sent && waUrl ? (
                <div
                  role="status"
                  className="mt-4 rounded-2xl border border-sand-400/60 bg-sand-100 p-4 text-sm leading-relaxed text-charcoal-700 animate-fade-up"
                >
                  <p className="flex items-start gap-2 font-semibold text-charcoal-900">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" />
                    Pesan WhatsApp sudah disiapkan.
                  </p>
                  <p className="mt-1.5">
                    Tekan kirim di aplikasi WhatsApp untuk meneruskan pesanan. Pesanan belum tercatat
                    sebelum pesan terkirim.
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal-950 underline decoration-charcoal-900/30 underline-offset-4 hover:decoration-charcoal-900"
                  >
                    Buka WhatsApp lagi
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : (
                <p className="mt-3 text-xs leading-relaxed text-charcoal-500">
                  Tombol di atas membuka WhatsApp berisi ringkasan pesanan. Lengkapi data pemesan agar
                  pesan dapat disusun.
                </p>
              )}

              <div className="mt-5 flex flex-col gap-3 border-t border-charcoal-900/8 pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
                <Link
                  to="/menu"
                  className="font-semibold text-charcoal-700 underline decoration-charcoal-900/25 underline-offset-4 transition hover:text-charcoal-950 hover:decoration-charcoal-900"
                >
                  Tambah menu lain
                </Link>

                {confirmingClear ? (
                  <span className="flex flex-wrap items-center gap-2 text-xs text-charcoal-600">
                    Kosongkan semua item?
                    <button
                      type="button"
                      onClick={handleClear}
                      className="rounded-full bg-bara-100 px-2.5 py-1 font-semibold text-bara-600 transition hover:bg-bara-100/70"
                    >
                      Ya, kosongkan
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingClear(false)}
                      className="rounded-full px-2.5 py-1 font-semibold text-charcoal-700 transition hover:bg-charcoal-950/[0.06]"
                    >
                      Batal
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingClear(true)}
                    className="inline-flex items-center gap-1.5 self-start text-charcoal-500 transition hover:text-bara-600 sm:self-auto"
                  >
                    <Trash className="h-4 w-4" />
                    Kosongkan keranjang
                  </button>
                )}
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-sand-100 p-3.5 text-xs leading-relaxed text-charcoal-600">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-charcoal-500" />
                <p>
                  Pesanan diproses pada jam operasional {SITE_HOURS_SHORT}. Pengantaran mengikuti
                  radius {SITE.delivery.radiusKm} km dari {SITE.address.short}.
                </p>
              </div>

              <div className="mt-3 flex items-start gap-2.5 rounded-2xl bg-sand-100 p-3.5 text-xs leading-relaxed text-charcoal-600">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-charcoal-500" />
                <p>
                  Alamat dan jam operasional di atas adalah data contoh untuk keperluan proyek
                  akademik.
                </p>
              </div>
            </aside>
          </form>
        )}
      </section>
    </>
  );
}
