"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Magnetic from "@/components/Magnetic";
import { TransitionLink, usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/components/LanguageProvider";

const rise = [0.33, 1, 0.68, 1];

// Halaman 404: nada yang sama dengan halaman lain (latar gelap, garis tipis,
// lingkaran biru yang menimpanya). Teks ada di kamus bahasa, bagian "notFound".
export default function NotFoundView() {
  const { t } = useLanguage();
  const { covered } = usePageTransition();
  const ready = !covered;

  return (
    <main className="relative flex min-h-svh flex-col justify-center bg-[#1C1D20] px-5 py-32 text-white md:px-[6vw]">
      <Navbar />

      <div className="mx-auto w-full max-w-[1500px]">
        <motion.p
          initial={{ y: 60, opacity: 0 }}
          animate={ready ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: rise, delay: 0.1 }}
          aria-hidden="true"
          className="text-[clamp(8rem,30vw,26rem)] font-light leading-[0.8] tracking-[-0.05em]"
        >
          404
        </motion.p>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={ready ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: rise, delay: 0.3 }}
          className="relative mt-12 border-t border-neutral-800 pt-8 md:mt-16"
        >
          {/* Lingkaran biru yang menimpa garis, seperti di halaman About */}
          <div className="absolute right-0 top-0 -translate-y-1/2 md:right-[4%]">
            <Magnetic strength={0.3}>
              <TransitionLink
                href="/"
                label={t("navigation.home")}
                className="flex h-[clamp(6rem,10vw,10rem)] w-[clamp(6rem,10vw,10rem)] items-center justify-center rounded-full bg-[#455CE9] px-3 text-center text-[clamp(0.9rem,1.2vw,1.2rem)] leading-tight text-white transition-transform duration-500 ease-out hover:scale-105"
              >
                {t("notFound.back")}
              </TransitionLink>
            </Magnetic>
          </div>

          <h1 className="max-w-[16ch] text-[clamp(1.75rem,3.6vw,3.6rem)] font-normal leading-[1.05] tracking-[-0.03em]">
            {t("notFound.title")}
          </h1>
          <p className="mt-5 max-w-[40ch] text-[clamp(1rem,1.2vw,1.2rem)] leading-relaxed text-neutral-400">
            {t("notFound.text")}
          </p>
        </motion.div>
      </div>
    </main>
  );
}