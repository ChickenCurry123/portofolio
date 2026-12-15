"use client";

import { LANGUAGES, useLanguage } from "./LanguageProvider";

/**
 * Tombol bahasa "EN / ES".
 * Sengaja kecil dan huruf kapital berjarak, seperti label kecil lain di situs ini,
 * supaya terlihat menyatu dengan navigasi, bukan elemen tambahan.
 * Bahasa aktif penuh dan bertitik di bawahnya (seperti titik pada link menu).
 *
 * Props:
 *  - tone    : kelas warna teks, mis. "text-white" atau "text-[#1C1D20]"
 *  - dotTone : kelas warna titik aktif, mis. "bg-white"
 */
export default function LanguageSwitcher({
  tone = "text-white",
  dotTone = "bg-white",
  className = "",
}) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("navigation.language")}
      className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] ${tone} ${className}`}
    >
      {LANGUAGES.map(({ code, label, name }, index) => {
        const active = code === lang;

        return (
          <span key={code} className="flex items-center gap-3">
            {index > 0 && (
              <span aria-hidden="true" className="opacity-30">
                /
              </span>
            )}

            <button
              type="button"
              lang={code}
              title={name}
              aria-label={name}
              aria-pressed={active}
              onClick={() => setLang(code)}
              className={`relative cursor-pointer transition-opacity duration-300 ${
                active ? "opacity-100" : "opacity-40 hover:opacity-80"
              }`}
            >
              {label}
              <span
                aria-hidden="true"
                className={`absolute left-1/2 top-full mt-1.5 h-1 w-1 -translate-x-1/2 rounded-full transition-transform duration-300 ${dotTone} ${
                  active ? "scale-100" : "scale-0"
                }`}
              />
            </button>
          </span>
        );
      })}
    </div>
  );
}