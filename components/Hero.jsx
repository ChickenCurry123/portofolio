"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useVelocity,
  useAnimationFrame,
  useSpring,
} from "framer-motion";
import { useRef, useEffect } from "react";
import LocationPill from "@/components/LocationPill";
import { useLanguage } from "@/components/LanguageProvider";

/*
  RESPONSIF
  - Desktop (md ke atas): pil lokasi di kiri, teks "Designer & Developer" di kanan atas.
  - Mobile: teks pindah ke kiri bawah (dengan panah), pil lokasi diganti ikon globe
    di kanan bawah, nama berjalan naik di atas keduanya, foto dibuat lebih lebar.
  Lebar foto di mobile diatur di className <Image>: "w-[125vw]".
  Makin besar angkanya, wajah makin dekat. Di desktop tetap 640px.
*/

export default function Hero() {
  const { t } = useLanguage();
  const container = useRef(null);
  const slider = useRef(null);
  const imageRef = useRef(null);

  // ==========================================
  // MARQUEE
  // ==========================================
  const x = useRef(0);
  const direction = useRef(-1);

  // ==========================================
  // PHOTO POSITION
  // ==========================================
  const imageY = useRef(96);
  const targetImageY = useRef(96);

  // ==========================================
  // SCROLL VELOCITY
  // ==========================================
  const { scrollY } = useScroll();

  const scrollVelocity = useVelocity(scrollY);

  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 1000,
    damping: 100,
  });

  // ==========================================
  // SCROLL LISTENER
  // ==========================================
  useEffect(() => {
    const unsubscribe = smoothVelocity.on("change", (v) => {
      // Arah marquee mengikuti arah scroll
      if (v > 0) direction.current = 1;
      if (v < 0) direction.current = -1;

      // Scroll turun -> foto turun, scroll naik -> foto naik.
      // 0.055 = seberapa sensitif foto terhadap kecepatan scroll.
      const movement = v * 0.055;

      targetImageY.current = Math.max(20, Math.min(180, 96 + movement));
    });

    return () => {
      unsubscribe();
    };
  }, [smoothVelocity]);

  // ==========================================
  // ANIMATION LOOP
  // ==========================================
  useAnimationFrame(() => {
    // Marquee
    const baseSpeed = 0.008;
    const velocityFactor = Math.abs(smoothVelocity.get()) * 0.00008;
    const moveBy = direction.current * (baseSpeed + velocityFactor);

    x.current += moveBy;

    if (x.current <= -50) {
      x.current = 0;
    } else if (x.current > 0) {
      x.current = -50;
    }

    if (slider.current) {
      slider.current.style.transform = `translateX(${x.current}%)`;
    }

    // Foto: semakin kecil angka 0.08, semakin lembut gerakannya
    imageY.current += (targetImageY.current - imageY.current) * 0.08;

    if (imageRef.current) {
      imageRef.current.style.transform = `
        translate3d(0, ${imageY.current}px, 0)
        scale(1.08)
      `;
    }
  });

  return (
    <section
      ref={container}
      className="relative h-svh w-full overflow-hidden bg-[#9ea3a3] md:h-screen"
    >
      {/* ===== LOKASI (desktop saja) ===== */}
      <div className="absolute left-[-65px] top-[45%] z-30 hidden md:block">
        <LocationPill />
      </div>

      {/* ===== FOTO ===== */}
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
        <div
          ref={imageRef}
          className="relative will-change-transform"
          style={{ transform: "translate3d(0, 96px, 0) scale(1.08)" }}
        >
          <Image
            src="/herofix.png"
            alt="Raihan Ramadhan"
            width={640}
            height={10000}
            priority
            className="w-[125vw] max-w-none object-contain md:w-[640px]"
          />
        </div>
      </div>

      {/* ===== TEKS "DESIGNER & DEVELOPER" =====
          Mobile: kiri bawah. Desktop: kanan atas. */}
      <div className="absolute bottom-8 left-5 z-30 md:bottom-auto md:left-auto md:right-[6vw] md:top-[35%]">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
          className="flex flex-col gap-4 text-white antialiased md:gap-8"
        >
          {/* Panah */}
          <svg
            className="h-6 w-6 md:h-8 md:w-8"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 17L17 7M17 7H7M17 7V17"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Judul: dua baris di mobile, satu baris di desktop */}
          <p className="max-w-[14ch] text-[clamp(1.15rem,5vw,1.5rem)] font-normal leading-[1.15] tracking-[-0.01em] md:max-w-none md:text-[48px] md:leading-[1.05]">
            {t("hero.role")}
          </p>
        </motion.div>
      </div>

      {/* ===== IKON GLOBE (mobile saja) ===== */}
      <div className="absolute bottom-8 right-5 z-30 text-white md:hidden" aria-hidden="true">
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        >
          <circle cx="12" cy="12" r="9.5" />
          <ellipse cx="12" cy="12" rx="4" ry="9.5" />
          <path d="M2.5 12h19M4 7h16M4 17h16" />
        </svg>
      </div>

      {/* ===== NAMA BERJALAN =====
          Mobile: naik di atas teks bawah. Desktop: menempel di bawah. */}
      <div className="absolute bottom-[24svh] z-20 w-full overflow-hidden md:bottom-[5vh]">
        <div ref={slider} className="flex w-max will-change-transform">
          {[...Array(8)].map((_, i) => (
            <span
              key={i}
              className="mr-[4vw] whitespace-nowrap text-[28vw] font-light leading-none text-white md:text-[15vw]"
            >
              Raihan Ramadhan —
            </span>
          ))}
        </div>
      </div>

      {/* ===== SCROLL (desktop saja) ===== */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xs text-neutral-600 md:block">
        ↓ Scroll
      </div>
    </section>
  );
}