"use client";
import { useEffect } from "react";

export default function GlobalScramble() {
  useEffect(() => {
    const triggerScramble = (e) => {
      // Cari elemen TextScramble terdekat yang sedang disentuh kursor
      const el = e.target.closest('[data-scramble-text]');
      
      if (el) {
        el.dispatchEvent(new CustomEvent("triggerScramble"));
      }
    };

    window.addEventListener("mouseover", triggerScramble);
    window.addEventListener("mouseout", triggerScramble);

    return () => {
      window.removeEventListener("mouseover", triggerScramble);
      window.removeEventListener("mouseout", triggerScramble);
    };
  }, []);

  return null;
}