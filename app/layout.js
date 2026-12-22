import "./globals.css";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import { PageTransitionProvider } from "@/components/PageTransition";
import { ProjectDetailProvider } from "@/components/ProjectDetail";
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, pageMetadata } from "@/data/seo";

const neueMontreal = localFont({
  src: [
    {
      path: "./fonts/NeueMontreal-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/NeueMontreal-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/NeueMontreal-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal",
  display: "swap",
});

// Metadata bawaan seluruh situs. Halaman lain (About, Contact, Work) menimpanya
// dengan pageMetadata() miliknya sendiri. Semua pengaturan ada di data/seo.js.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  ...pageMetadata({ title: DEFAULT_TITLE, path: "/" }),
  // Verifikasi Google Search Console. Jangan dihapus.
  verification: {
    google: "CIdpgviFr5V4wAAJq-qfaEQlNFxVjI1YSz1AA6-KOn0",
  },
};

// Warna bilah alamat browser di HP (Chrome Android) mengikuti warna situs
export const viewport = {
  themeColor: "#1C1D20",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${neueMontreal.variable} font-sans`}>
        {/* SmoothScroll harus di LUAR PageTransitionProvider:
            pengunci scroll di dalam transisi membutuhkan Lenis di atasnya. */}
        <SmoothScroll>
          <LanguageProvider>
            <PageTransitionProvider>
              <ProjectDetailProvider>{children}</ProjectDetailProvider>
            </PageTransitionProvider>
          </LanguageProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}