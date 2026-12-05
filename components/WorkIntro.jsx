
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const easing = [0.76, 0, 0.24, 1];

export default function WorkIntro({ onFinish }) {
  const [dimension, setDimension] = useState({
    width: 0,
    height: 0,
  });

  const onFinishRef = useRef(onFinish);

  // Selalu gunakan callback terbaru dari parent
  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  // Mengambil ukuran layar dan menjalankan timer intro
  useEffect(() => {
    const updateDimension = () => {
      setDimension({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimension();

    window.addEventListener("resize", updateDimension);

    const timeout = window.setTimeout(() => {
      onFinishRef.current?.();
    }, 1500);

    return () => {
      window.removeEventListener("resize", updateDimension);
      window.clearTimeout(timeout);
    };
  }, []);

  const { width, height } = dimension;

  const initialPath = `
    M0 0
    L${width} 0
    L${width} ${height}
    Q${width / 2} ${height + 300} 0 ${height}
    L0 0
    Z
  `;

  const exitPath = `
    M0 0
    L${width} 0
    L${width} ${height}
    Q${width / 2} ${height} 0 ${height}
    L0 0
    Z
  `;

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{
        duration: 1.2,
        ease: easing,
        delay: 0.15,
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#1C1D20]"
      aria-label="Loading Work page"
      role="status"
    >
      {width > 0 && height > 0 && (
        <>
          {/* CENTER TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -35 }}
            transition={{
              duration: 0.7,
              ease: [0.33, 1, 0.68, 1],
            }}
            className="relative z-[110] flex items-center gap-4"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{
                duration: 0.5,
                ease: easing,
              }}
              className="h-2.5 w-2.5 rounded-full bg-white"
            />

            <h1 className="text-4xl font-light uppercase tracking-[0.18em] text-white sm:text-5xl md:text-6xl">
              Work
            </h1>
          </motion.div>

          {/* CURVED SVG TRANSITION */}
          <svg
            viewBox={`0 0 ${width} ${height + 300}`}
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <motion.path
              initial={{ d: initialPath }}
              exit={{ d: exitPath }}
              transition={{
                duration: 1.2,
                ease: easing,
                delay: 0.15,
              }}
              fill="#1C1D20"
            />
          </svg>
        </>
      )}
    </motion.div>
  );
}
