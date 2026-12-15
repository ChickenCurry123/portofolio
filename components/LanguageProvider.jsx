"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import en from "@/locales/en.json";
import es from "@/locales/es.json";

/*
  BAHASA
  ------
  - Pilihan disimpan di browser pengunjung (localStorage), alamat halaman tidak berubah.
  - Bahasa awal selalu "en", sama dengan yang dirender server. Setelah halaman tampil,
    pilihan yang tersimpan dibaca dan bahasa berganti. Pengunjung yang memilih Spanyol
    bisa melihat teks Inggris sekejap saat halaman baru dibuka.

  MENAMBAH BAHASA LAIN
  1. Buat locales/xx.json dengan kunci yang persis sama dengan en.json.
  2. Tambahkan ke `dictionaries` dan `LANGUAGES` di bawah.

  PEMAKAIAN DI KOMPONEN
    const { t } = useLanguage();
    t("hero.role")                                  -> "Designer & Developer"
    t("contactForm.whatsapp.greeting", { name })    -> mengisi {name} di dalam teks
  Kalau kunci tidak ada di bahasa aktif, dipakai teks Inggris. Kalau tidak ada juga,
  yang tampil adalah kuncinya sendiri (mudah ketahuan saat testing).
*/

export const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
];

const dictionaries = { en, es };
const DEFAULT_LANG = "en";
const STORAGE_KEY = "lang";

function lookup(dictionary, path) {
  return path
    .split(".")
    .reduce((node, key) => (node == null ? undefined : node[key]), dictionary);
}

const LanguageContext = createContext({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (key) => key,
  tOr: (key, fallback) => fallback,
  tRaw: () => undefined,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(DEFAULT_LANG);

  // Setelah tampil di browser, pakai pilihan yang pernah disimpan
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && dictionaries[saved]) setLangState(saved);
    } catch {
      // localStorage tidak tersedia (mode privat ketat): tetap pakai bahasa bawaan
    }
  }, []);

  // Atribut lang pada <html> ikut berganti (penting untuk pembaca layar dan terjemahan browser)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    if (!dictionaries[next]) return;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // abaikan
    }
  }, []);

  const t = useCallback(
    (key, vars) => {
      let value =
        lookup(dictionaries[lang], key) ??
        lookup(dictionaries[DEFAULT_LANG], key) ??
        key;

      if (vars && typeof value === "string") {
        value = value.replace(/\{(\w+)\}/g, (_, name) =>
          vars[name] != null ? String(vars[name]) : `{${name}}`
        );
      }
      return value;
    },
    [lang]
  );

  // Seperti t(), tapi kalau kuncinya tidak ada, kembalikan `fallback` (bukan nama kuncinya).
  // Dipakai untuk teks dari data yang bisa bertambah, misalnya nama layanan project.
  const tOr = useCallback(
    (key, fallback) =>
      lookup(dictionaries[lang], key) ??
      lookup(dictionaries[DEFAULT_LANG], key) ??
      fallback,
    [lang]
  );

  // Nilai mentah apa adanya (teks, daftar, atau objek). Dipakai untuk daftar seperti
  // poin-poin project. Mengembalikan undefined kalau kuncinya tidak ada.
  const tRaw = useCallback(
    (key) =>
      lookup(dictionaries[lang], key) ?? lookup(dictionaries[DEFAULT_LANG], key),
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, t, tOr, tRaw }),
    [lang, setLang, t, tOr, tRaw] 
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);