"use client";
import { useState, useCallback, useRef, useEffect } from "react";

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$€£@#%&*";

export default function TextScramble({ text, className = "" }) {
  const [displayText, setDisplayText] = useState(text);
  const isScrambling = useRef(false);
  const intervalRef = useRef(null);

  // Hanya acak jika teks berisi maksimal 4 kata
  const isShortEnough = text.split(" ").length <= 4;

  const runScramble = useCallback(() => {
    if (!isShortEnough || isScrambling.current) return;
    
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    isScrambling.current = true;
    let iteration = 0;

    intervalRef.current = setInterval(() => {
      setDisplayText(() =>
        text.split("").map((char, index) => {
          if (index < iteration) return text[index];
          if (char === " ") return " ";
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );

      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
        isScrambling.current = false;
      }
      iteration += 1 / 3;
    }, 30);
  }, [text, isShortEnough]);

  // Membersihkan interval jika komponen tidak lagi digunakan
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span 
      onMouseEnter={runScramble} // Triger saat kursor menyentuh kata ini
      onMouseLeave={runScramble} // Triger saat kursor meninggalkan kata ini
      className={`${className} inline-block cursor-default`}
    >
      {displayText}
    </span>
  );
}