"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Magnetic from "@/components/Magnetic";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/data/site";

const easing = [0.76, 0, 0.24, 1];
const rise = [0.33, 1, 0.68, 1];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Pertanyaan di form. Urutan = nomor 01, 02, dst.
// Teks label dan placeholder ada di kamus: locales/*.json, bagian "contactForm.fields.<name>".
const fields = [
  { name: "name", type: "text", required: true, autoComplete: "name" },
  { name: "email", type: "email", required: true, autoComplete: "email" },
  { name: "organization", type: "text", required: false, autoComplete: "organization" },
  { name: "services", type: "text", required: false },
  { name: "message", type: "textarea", required: true },
];

const emptyValues = {
  name: "",
  email: "",
  organization: "",
  services: "",
  message: "",
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "name";
  if (!values.email.trim()) {
    errors.email = "emailRequired";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "emailInvalid";
  }
  if (!values.message.trim()) errors.message = "message";
  return errors;
}

// Pesan yang terisi otomatis di WhatsApp (mengikuti bahasa yang dipilih).
// Pengirim masih bisa mengeditnya sebelum mengirim.
function buildMessage(v, t) {
  const name = v.name.trim();
  const organization = v.organization.trim();
  const services = v.services.trim();

  const greeting =
    t("contactForm.whatsapp.greeting", { firstName: site.firstName, name }) +
    (organization ? t("contactForm.whatsapp.from", { organization }) : "") +
    ".";

  const details = [];
  if (services) details.push(t("contactForm.whatsapp.looking", { services }));
  details.push(t("contactForm.whatsapp.email", { email: v.email.trim() }));

  return `${greeting}\n\n${details.join("\n")}\n\n${v.message.trim()}`;
}

function formatTime() {
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Jakarta",
  }).format(new Date());
  return `${time} GMT+7`;
}

function LocalTime() {
  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 30000);
    return () => clearInterval(id);
  }, []);

  // Waktu di server dan di browser bisa beda, jadi mismatch sesaat tidak masalah.
  return <span suppressHydrationWarning>{time}</span>;
}

export default function ContactView() {
  const { t } = useLanguage();
  const { covered } = usePageTransition();
  const ready = !covered;

  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      buildMessage(values, t)
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <main className="relative min-h-screen bg-[#1C1D20] text-white">
      <Navbar />

      <section className="px-[6vw] pb-10 pt-[26vh]">
        <div className="mx-auto grid max-w-[1500px] gap-x-10 md:grid-cols-12">
          {/* ===== HEADING ===== */}
          <h1 className="text-[clamp(2.75rem,5.8vw,6.5rem)] font-normal leading-[1] tracking-[-0.03em] md:col-span-8 md:col-start-2">
            {t("contactForm.headline").split("\n").map((line, i) => (
              <span key={line} className="block overflow-hidden py-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={ready ? { y: "0%" } : {}}
                  transition={{ duration: 0.9, ease: easing, delay: 0.1 + i * 0.1 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* ===== FOTO + PANAH ===== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: rise, delay: 0.35 }}
            className="mt-12 md:col-span-3 md:col-start-10 md:mt-0 md:self-center"
          >
            <div className="relative h-[clamp(5rem,6.5vw,8rem)] w-[clamp(5rem,6.5vw,8rem)] overflow-hidden rounded-full bg-[#9ea3a3]">
              {/* Foto dari site.avatar (data/site.js). */}
              <Image
                src={site.avatar}
                alt={site.name}
                fill
                sizes="130px"
                className="object-cover"
                style={{ objectPosition: site.avatarPosition }}
              />
            </div>

            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              className="mt-[clamp(2rem,4vw,4.5rem)] text-white"
              aria-hidden="true"
            >
              <path
                d="M7 7L17 17M17 17H7M17 17V7"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* ===== FORM ===== */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative mb-[clamp(5rem,10vw,10rem)] mt-[14vh] border-t border-neutral-800 md:col-span-7 md:col-start-2"
          >
            {fields.map((field, index) => (
              <Field
                key={field.name}
                index={index}
                field={field}
                value={values[field.name]}
                error={errors[field.name]}
                onChange={handleChange}
                ready={ready}
              />
            ))}

            {/* Tombol bulat yang menimpa garis terakhir */}
            <div className="absolute bottom-0 right-[4%] translate-y-1/2">
              <Magnetic strength={0.3}>
                <button
                  type="submit"
                  className="group relative flex h-[clamp(7.5rem,12vw,14.5rem)] w-[clamp(7.5rem,12vw,14.5rem)] items-center justify-center overflow-hidden rounded-full bg-[#455CE9] text-[clamp(1rem,1.3vw,1.3rem)] text-white transition-transform duration-500 ease-out hover:scale-105"
                >
                  <span className="relative z-10">{t("contactForm.submit")}</span>
                </button>
              </Magnetic>
            </div>

            {sent && (
              <p
                role="status"
                className="absolute left-0 top-full mt-10 max-w-[44ch] text-sm leading-relaxed text-neutral-400"
              >
                {t("contactForm.sent")}{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-white underline underline-offset-4"
                >
                  {site.email}
                </a>
                .
              </p>
            )}
          </form>

          {/* ===== DETAIL KONTAK ===== */}
          <aside className="mt-[14vh] space-y-14 pt-8 md:col-span-3 md:col-start-10">
            <DetailGroup label={t("contactForm.contactDetails")}>
              {/* Ukuran font = 5.6% lebar kolom, jadi email selalu muat satu baris.
                  Mau lebih kecil/besar? ubah angka 5.6cqw. */}
              <a
                href={`mailto:${site.email}`}
                className="block whitespace-nowrap text-[clamp(0.8rem,5.6cqw,1.3rem)] transition-opacity hover:opacity-60"
              >
                {site.email}
              </a>
              <a
                href={`tel:+${site.whatsapp}`}
                className="block transition-opacity hover:opacity-60"
              >
                {site.phone}
              </a>
            </DetailGroup>

            <DetailGroup label={t("contactForm.basedIn")}>
              <p>{t("aboutSection.locationValue")}</p>
              <p>
                {t("aboutSection.statusLabel")}: {t("aboutSection.statusValue")}
              </p>
            </DetailGroup>

            <DetailGroup label={t("navigation.socials")}>
              {site.socials.map((social) => {
                const external = social.href.startsWith("http");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block transition-opacity hover:opacity-60"
                  >
                    {social.label}
                  </a>
                );
              })}
            </DetailGroup>
          </aside>
        </div>

        {/* ===== BAR BAWAH ===== */}
        <div className="mx-auto mt-[22vh] flex max-w-[1500px] flex-col gap-10 pb-6 text-sm md:flex-row md:items-end md:justify-between">
          <div className="flex gap-16">
            <InfoItem label={t("contactForm.version")} value={t("contactForm.versionValue")} />
            <InfoItem label={t("contactForm.localTime")} value={<LocalTime />} />
          </div>

          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.15em] text-neutral-400">
              {t("navigation.socials")}
            </p>
            <div className="flex gap-8 text-[clamp(1rem,1.2vw,1.2rem)]">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  {...(social.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="transition-opacity hover:opacity-60"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------- SATU PERTANYAAN DI FORM ---------- */
function Field({ index, field, value, error, onChange, ready }) {
  const { t } = useLanguage();
  const id = `contact-${field.name}`;
  const placeholder = t(`contactForm.fields.${field.name}.placeholder`);

  const shared = {
    id,
    name: field.name,
    value,
    onChange,
    placeholder: field.required ? `${placeholder} *` : placeholder,
    autoComplete: field.autoComplete,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    className:
      "w-full bg-transparent text-[clamp(1.1rem,1.7vw,1.6rem)] text-white outline-none placeholder:text-neutral-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: rise, delay: 0.5 + index * 0.08 }}
      // Garis putih yang "terisi" dari kiri ke kanan saat field difokus
      className="relative border-b border-neutral-800 py-8 after:absolute after:bottom-[-1px] after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-700 after:ease-out focus-within:after:scale-x-100 md:py-10"
    >
      <div className="grid grid-cols-[2.75rem_1fr] md:grid-cols-[5.25rem_1fr]">
        <span className="pt-2 text-sm text-neutral-500">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div>
          <label
            htmlFor={id}
            className="block text-[clamp(1.25rem,2vw,1.9rem)] leading-tight"
          >
            {t(`contactForm.fields.${field.name}.label`)}
          </label>

          <div className="mt-5">
            {field.type === "textarea" ? (
              <textarea
                rows={5}
                {...shared}
                className={`${shared.className} min-h-[14vh] resize-none`}
              />
            ) : (
              <input type={field.type} {...shared} />
            )}
          </div>

          {error && (
            <p
              id={`${id}-error`}
              role="alert"
              className="mt-3 text-sm text-[#ff7a7a]"
            >
              {t(`contactForm.errors.${error}`)}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- BAGIAN KECIL ---------- */
function DetailGroup({ label, children }) {
  return (
    <div className="@container">
      <p className="mb-5 text-[11px] uppercase tracking-[0.15em] text-neutral-400">
        {label}
      </p>
      <div className="space-y-3 text-[clamp(1.05rem,1.35vw,1.4rem)] leading-snug">
        {children}
      </div>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div>
      <p className="mb-3 text-[11px] uppercase tracking-[0.15em] text-neutral-400">
        {label}
      </p>
      <p className="text-[clamp(1rem,1.2vw,1.2rem)]">{value}</p>
    </div>
  );
}