import { useEffect, useMemo, useState, type FormEvent } from "react";
import { buttonStyles } from "@/components/Button";
import { TextArea, TextField } from "@/components/Field";
import {
  ArrowUpRight,
  Check,
  Clock,
  Info,
  MapPin,
  Plus,
  WhatsApp,
} from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { FAQ, MAPS_SEARCH_URL, SITE } from "@/data/site";
import {
  buildContactMessage,
  buildWhatsAppUrl,
  formatPhoneDisplay,
  normalizePhone,
  openExternal,
  validateMessage,
  validateName,
  validatePhoneInput,
} from "@/lib/format";

type FieldKey = "name" | "phone" | "message";

const FIELD_IDS: Record<FieldKey, string> = {
  name: "kontak-nama",
  phone: "kontak-whatsapp",
  message: "kontak-pesan",
};

export function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [sent, setSent] = useState(false);

  const errors = useMemo<Record<FieldKey, string | null>>(
    () => ({
      name: validateName(name),
      phone: validatePhoneInput(phone),
      message: validateMessage(message),
    }),
    [name, phone, message],
  );

  const hasErrors = Boolean(errors.name || errors.phone || errors.message);

  const waUrl = useMemo(() => {
    if (hasErrors) return null;
    const normalized = normalizePhone(phone);
    if (!normalized) return null;
    const text = buildContactMessage({
      name: name.trim().replace(/\s+/g, " "),
      phone: formatPhoneDisplay(normalized),
      message: message.trim(),
    });
    return buildWhatsAppUrl(text);
  }, [hasErrors, name, phone, message]);

  useEffect(() => {
    setSent(false);
  }, [name, phone, message]);

  const showError = (key: FieldKey) => (attempted || touched[key] ? errors[key] : null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);

    const order: FieldKey[] = ["name", "phone", "message"];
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

  return (
    <>
      <PageHeader
        eyebrow="Kontak"
        title={
          <>
            Mari <em className="italic text-sand-700">bicara</em>
          </>
        }
        lead="Punya pertanyaan tentang menu, pesanan, atau pengantaran? Sampaikan melalui WhatsApp. Formulir di bawah akan menyusun pesan Anda secara otomatis."
      />

      <section className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* Informasi kontak */}
        <div className="space-y-4">
          <Reveal className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-200 text-charcoal-800">
                <WhatsApp className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-[1.4rem] leading-none text-charcoal-950">
                  WhatsApp
                </h2>
                <a
                  href={buildWhatsAppUrl("Halo Rasa Nusantara, saya ingin bertanya.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal-950 underline decoration-charcoal-900/25 underline-offset-4 transition hover:decoration-charcoal-900"
                >
                  {SITE.whatsapp.display}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-500">
                  Nomor contoh untuk proyek akademik. Balasan mengikuti jam operasional.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-200 text-charcoal-800">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-[1.4rem] leading-none text-charcoal-950">Alamat</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
                  {SITE.address.street}
                  <br />
                  {SITE.address.area}
                  <br />
                  {SITE.address.city}
                </p>
                <a
                  href={MAPS_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal-800 underline decoration-charcoal-900/25 underline-offset-4 transition hover:text-charcoal-950 hover:decoration-charcoal-900"
                >
                  Buka di Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="rounded-[1.8rem] border border-charcoal-900/10 bg-cream p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-200 text-charcoal-800">
                <Clock className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-[1.4rem] leading-none text-charcoal-950">
                  Jam operasional
                </h2>
                <dl className="mt-4 text-sm">
                  {SITE.hours.map((entry) => (
                    <div key={entry.day} className="flex items-center justify-between gap-4 py-1.5">
                      <dt className="text-charcoal-600">{entry.day}</dt>
                      <dd className="font-medium text-charcoal-950">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>

          <div className="flex items-start gap-2.5 rounded-2xl border border-charcoal-900/10 bg-sand-100 p-4 text-xs leading-relaxed text-charcoal-600">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-charcoal-500" />
            <p>
              Situs ini tidak memproses pembayaran dan tidak menyimpan data pelanggan. Pesan hanya
              diteruskan melalui aplikasi WhatsApp Anda sendiri.
            </p>
          </div>
        </div>

        {/* Formulir pesan */}
        <Reveal className="rounded-[2rem] border border-charcoal-900/10 bg-cream p-6 md:p-8">
          <p className="eyebrow">Formulir pesan</p>
          <h2 className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal-950">
            Tulis pesan Anda
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
            Isi formulir di bawah ini. Setelah dikirim, WhatsApp akan terbuka dengan pesan yang sudah
            tersusun.
          </p>

          <form noValidate onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                id={FIELD_IDS.name}
                label="Nama"
                required
                value={name}
                onChange={setName}
                onBlur={() => setTouched((previous) => ({ ...previous, name: true }))}
                error={showError("name")}
                placeholder="Contoh: Budi Santoso"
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
                hint="Contoh: 0812-3456-7890."
                placeholder="0812-3456-7890"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={18}
              />
            </div>

            <TextArea
              id={FIELD_IDS.message}
              label="Pesan"
              required
              value={message}
              onChange={setMessage}
              onBlur={() => setTouched((previous) => ({ ...previous, message: true }))}
              error={showError("message")}
              hint="Minimal 10 karakter, maksimal 600 karakter."
              placeholder="Tulis pertanyaan Anda tentang menu, pesanan, atau pengantaran."
              rows={5}
              maxLength={600}
            />

            <button type="submit" className={buttonStyles("dark", "lg", "w-full sm:w-auto")}>
              <WhatsApp className="h-[1.1rem] w-[1.1rem]" />
              Kirim via WhatsApp
            </button>

            {sent && waUrl ? (
              <div
                role="status"
                className="rounded-2xl border border-sand-400/60 bg-sand-100 p-4 text-sm leading-relaxed text-charcoal-700 animate-fade-up"
              >
                <p className="flex items-start gap-2 font-semibold text-charcoal-900">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  Pesan WhatsApp sudah disiapkan.
                </p>
                <p className="mt-1.5">
                  Tekan kirim di aplikasi WhatsApp untuk meneruskan pesan Anda. Pesan belum terkirim
                  sebelum Anda menekan tombol kirim di WhatsApp.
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
            ) : null}
          </form>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="border-t border-charcoal-900/10 bg-sand-100 py-14 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Tanya jawab</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.8vw,2.8rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal-950">
              Pertanyaan umum
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal-600">
              Belum menemukan jawabannya? Sampaikan pertanyaan Anda melalui formulir di atas atau
              langsung melalui WhatsApp.
            </p>
          </Reveal>

          <Reveal>
            <div className="divide-y divide-charcoal-900/10 border-y border-charcoal-900/10">
              {FAQ.map((item) => (
                <details key={item.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[0.98rem] font-semibold text-charcoal-950 transition-colors hover:text-charcoal-700 [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Plus
                      aria-hidden
                      className="h-4 w-4 shrink-0 text-charcoal-500 transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-charcoal-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
