"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const EASE = [0.76, 0, 0.24, 1];
const SLIDE_DURATION = 0.8;
const SLIDE_DELAY_MS = SLIDE_DURATION * 1000 + 100;

export default function WorkIntro({ onFinish }) {
  const [showText, setShowText] = useState(false);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const resize = () => setDimension({ width: window.innerWidth, height: window.innerHeight });
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    const showTimeout = setTimeout(() => setShowText(true), SLIDE_DELAY_MS);
    const finishTimeout = setTimeout(() => onFinish(), SLIDE_DELAY_MS + 700);
    return () => {
      clearTimeout(showTimeout);
      clearTimeout(finishTimeout);
    };
  }, [onFinish]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  return (
    <motion.div
      initial={{ y: "100vh" }}
      animate={{ y: "0" }}
      exit={{ y: "-100vh" }}
      transition={{ duration: SLIDE_DURATION, ease: EASE, delay: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C1D20]"
    >
      {dimension.width > 0 && (
        <>
          {showText && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -80 }}
              transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
              className="flex items-center gap-4 z-[110] pointer-events-none"
            >
              <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
              <h1 className="text-white text-5xl font-light tracking-widest uppercase">
                Work
              </h1>
            </motion.div>
          )}

          <svg className="absolute top-0 w-full h-[calc(100%+300px)] pointer-events-none">
            <motion.path
              initial={{ d: initialPath }}
              exit={{ d: targetPath }}
              transition={{ duration: SLIDE_DURATION, ease: EASE, delay: 0.2 }}
              fill="#1C1D20"
            />
          </svg>
        </>
      )}
    </motion.div>
  );
}