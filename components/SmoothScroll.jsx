"use client";

import { ReactLenis } from "lenis/react";

export default function SmoothScroll({ children }) {
  const lenisOptions = {
    // Durasi scroll (1.2 - 1.5 detik adalah sweet spot Dennis Snellenberg)
    duration: 1.2,
    // Easing eksponensial untuk sensasi 'melayang'
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: "vertical",
    gestureDirection: "vertical",
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    // Semakin kecil lerp, semakin empuk/lambat berhentinya
    lerp: 0.07, 
    infinite: false,
  };

  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}