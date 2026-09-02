"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";

const TransitionContext = createContext(null);
export function useTransition() {
  return useContext(TransitionContext);
}

const EASE = [0.76, 0, 0.24, 1];
const COVER_DURATION = 0.9;
const REVEAL_DURATION = 0.9;
const HOLD_MS = 700;
const WAVE = 90;

const pageNames = { "/": "Home", "/work": "Work", "/about": "About", "/contact": "Contact" };
const greetings = ["Hello", "Bonjour", "Ciao", "Olá", "안녕하세요", "Kon'nichiwa", "Nǐ hǎo", "Annyeong", "Hallo"];

// Satu pita (band) setinggi layar, dengan tepi atas & bawah sama-sama melengkung.
// edgeTop = posisi Y tepi atas pita. Dianimasikan TURUN dari +height (band di bawah layar,
// gak kelihatan) ke 0 (band nutup penuh layar) lalu TERUS ke -height (band lewat atas, layar full ke-reveal).
// Satu parameter, satu arah terus — gak pernah balik.
function bandPath(edgeTop, width, height) {
  const waveTop = edgeTop - WAVE;
  const bottom = edgeTop + height;
  const waveBottom = bottom + WAVE;
  return `M0 ${edgeTop} Q${width / 2} ${waveTop} ${width} ${edgeTop} L${width} ${bottom} Q${width / 2} ${waveBottom} 0 ${bottom} Z`;
}

export default function TransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const [phase, setPhase] = useState("cover"); // cover | greeting | hold | reveal | idle
  const [label, setLabel] = useState(null);
  const [greetIndex, setGreetIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const resize = () => setDimension({ width: window.innerWidth, height: window.innerHeight });
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // ---- FIRST LOAD ----
  useEffect(() => {
    const alreadyEntered = sessionStorage.getItem("site-entered") === "true";

    if (alreadyEntered) {
      setLabel(pageNames[pathname] || "");
      setPhase("cover");
      const t = setTimeout(() => setPhase("reveal"), HOLD_MS);
      return () => clearTimeout(t);
    }

    sessionStorage.setItem("site-entered", "true");

    if (pathname === "/") {
      setPhase("greeting");
    } else {
      setLabel(pageNames[pathname] || "");
      setPhase("cover");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- GREETING CYCLE (Home, first load doang) ----
  useEffect(() => {
    if (phase !== "greeting") return;
    if (greetIndex < greetings.length - 1) {
      const delay = greetIndex === 0 || greetIndex === greetings.length - 2 ? 900 : 150;
      const t = setTimeout(() => setGreetIndex((i) => i + 1), delay);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase("reveal"), 700);
    return () => clearTimeout(t);
  }, [phase, greetIndex]);

  // ---- COVER selesai -> hold sebentar -> reveal ----
  useEffect(() => {
    if (phase !== "cover") return;
    if (pathname === "/" && !sessionStorage.getItem("greeted-once")) return; // biar greeting yang ngatur
    const t = setTimeout(() => setPhase("reveal"), COVER_DURATION * 1000 + HOLD_MS);
    return () => clearTimeout(t);
  }, [phase, pathname]);

  // ---- REVEAL -> IDLE ----
  useEffect(() => {
    if (phase !== "reveal") return;
    const t = setTimeout(() => setPhase("idle"), REVEAL_DURATION * 1000 + 100);
    return () => clearTimeout(t);
  }, [phase]);

  // ---- DIPANGGIL DARI TransitionLink ----
  const navigate = useCallback(
    (href) => {
      if (href === pathname || (phase !== "idle" && phase !== undefined)) return;

      setLabel(pageNames[href] || "");
      setGreetIndex(0);
      setPhase("cover");

      setTimeout(() => {
        router.push(href);
      }, COVER_DURATION * 1000 + HOLD_MS * 0.4);

      setTimeout(() => {
        setPhase("reveal");
      }, COVER_DURATION * 1000 + HOLD_MS);
    },
    [pathname, phase, router]
  );

  const showOverlay = phase !== "idle";
  const isGreeting = phase === "greeting";
  const { width, height } = dimension;

  const startPath = bandPath(height, width, height); // band di bawah layar
  const closedPath = bandPath(0, width, height); // band nutup penuh
  const endPath = bandPath(-height, width, height); // band lewat atas, full reveal

  const targetD =
    phase === "reveal" ? endPath : phase === "idle" ? endPath : closedPath;
  const initialD = startPath;
  const duration = phase === "reveal" ? REVEAL_DURATION : COVER_DURATION;

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}

      {showOverlay && width > 0 && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-none">
          <svg className="absolute inset-0 w-full h-full">
            <motion.path
              initial={{ d: initialD }}
              animate={{ d: targetD }}
              transition={{ duration, ease: EASE }}
              fill="#1C1D20"
            />
          </svg>

          {isGreeting ? (
            <motion.h1
              key={greetIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
              className="relative z-10 text-white text-7xl font-medium"
            >
              {`• ${greetings[greetIndex]}`}
            </motion.h1>
          ) : (
            label && (
              <motion.div
                key={label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
                className="relative z-10 flex items-center gap-4 text-white"
              >
                <span className="w-3 h-3 bg-white rounded-full animate-pulse" />
                <h1 className="text-5xl md:text-7xl font-light tracking-widest uppercase">
                  {label}
                </h1>
              </motion.div>
            )
          )}
        </div>
      )}
    </TransitionContext.Provider  >
  );
}