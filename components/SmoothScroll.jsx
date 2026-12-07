"use client";

import { useEffect, useMemo, useRef } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { cancelFrame, frame, useReducedMotion } from "framer-motion";

/*
  RASA SCROLL
  -----------
  LERP = seberapa cepat scroll "mengejar" tujuannya di setiap frame.
  Makin KECIL = makin berat dan licin (meluncur lebih lama).

    0.12   ringan
    0.085  seimbang
    0.065  berat   <- sekarang
    0.05   sangat berat

  WHEEL_MULTIPLIER = jarak per putaran roda mouse. 1 = bawaan, 0.9 = sedikit lebih pendek,
  jadi gerakannya terasa lebih "tertahan".
*/
const LERP = 0.095;
const WHEEL_MULTIPLIER = 0.9;

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Lenis ikut "detak" Framer Motion, bukan loop requestAnimationFrame sendiri.
  // Dengan begitu animasi yang mengikuti scroll (paralaks, marquee, reveal footer)
  // dan scroll itu sendiri selalu sinkron dalam satu frame, tidak saling mendahului.
  useEffect(() => {
    function update({ timestamp }) {
      lenisRef.current?.lenis?.raf(timestamp);
    }

    frame.update(update, true);
    return () => cancelFrame(update);
  }, []);

  const options = useMemo(
    () => ({
      autoRaf: false, // di-drive oleh frame Framer Motion di atas
      lerp: LERP,
      wheelMultiplier: WHEEL_MULTIPLIER,
      // Orang yang mengaktifkan "kurangi gerakan" di sistemnya mendapat scroll biasa.
      smoothWheel: !reduceMotion,
      // Layar sentuh tetap memakai scroll bawaan browser (lebih natural di HP).
      syncTouch: false,
    }),
    [reduceMotion]
  );

  return (
    <ReactLenis root ref={lenisRef} options={options}>
      {children}
    </ReactLenis>
  );
}

/*
  KUNCI SCROLL
  ------------
  Dipakai saat ada lapisan penuh layar (menu, intro, transisi halaman).
  Kenapa perlu: `overflow: hidden` di body hanya menahan scroll buatan pengguna,
  sedangkan Lenis menggerakkan halaman lewat kode, jadi halaman di belakang
  tetap bisa ter-scroll.

  Pemakaian:  useScrollLock(true)   -> terkunci selama komponen tampil
              useScrollLock(isOpen) -> terkunci hanya saat isOpen true

  Penghitung `locks` memastikan kalau dua lapisan mengunci sekaligus
  (misalnya menu + transisi), scroll baru jalan lagi setelah KEDUANYA lepas.
*/
let locks = 0;

export function useScrollLock(locked) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis || !locked) return;

    locks += 1;
    lenis.stop();

    return () => {
      locks = Math.max(0, locks - 1);
      if (locks === 0) lenis.start();
    };
  }, [lenis, locked]);
}