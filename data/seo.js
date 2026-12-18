// Pengaturan SEO dan kartu pratinjau link, semuanya di satu tempat.
// Pindah ke domain sendiri? Cukup ubah SITE_URL, lalu deploy ulang.
export const SITE_URL = "https://raihanramadhan-dev.vercel.app";

export const SITE_NAME = "Raihan Ramadhan";
export const DEFAULT_TITLE = "Raihan Ramadhan — Creative Developer";
export const DEFAULT_DESCRIPTION =
  "Creative developer based in Jakarta. I design, build and deploy websites and web apps, from the first sketch to the live server.";

// Gambar kartu pratinjau (WhatsApp, LinkedIn, Slack, dll.). File: public/og.png, ukuran 1200x630.
// Mengganti gambarnya? Timpa public/og.png dengan nama yang sama. Kalau platform masih
// menampilkan gambar lama, itu cache mereka (lihat catatan di bawah).
export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Raihan Ramadhan, Creative Developer based in Jakarta",
};

/**
 * Metadata lengkap untuk satu halaman: judul, deskripsi, link kanonik,
 * Open Graph (WhatsApp, LinkedIn, Facebook) dan kartu Twitter/X.
 *
 * Pemakaian di app/<halaman>/page.js:
 *   export const metadata = pageMetadata({ title: "About — Raihan Ramadhan", description: "...", path: "/about" });
 */
export function pageMetadata({ title, description = DEFAULT_DESCRIPTION, path = "/" }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      locale: "en_US",
      alternateLocale: ["es_ES"],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}