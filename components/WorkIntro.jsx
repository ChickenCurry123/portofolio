  "use client";

  import { motion } from "framer-motion";
  import { useEffect, useState } from "react";

  export default function WorkIntro({ onFinish }) {
    const [dimension, setDimension] = useState({ width: 0, height: 0 });

    useEffect(() => {
      const resize = () => {
        setDimension({ width: window.innerWidth, height: window.innerHeight });
      };

      resize();
      window.addEventListener("resize", resize);

      const timeout = setTimeout(() => {
        onFinish();
      }, 1500);

      return () => {
        window.removeEventListener("resize", resize);
        clearTimeout(timeout);
      };
    }, [onFinish]);

    const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
    const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

    return (
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C1D20]"
        exit={{ y: "-100vh" }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
      >
        {dimension.width > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -80 }}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
              className="flex items-center gap-4 z-[110] pointer-events-none"
            >
              <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
              <h1 className="text-white text-5xl font-light tracking-widest uppercase">
                Work
              </h1>
            </motion.div>

            <svg className="absolute top-0 w-full h-[calc(100%+300px)] pointer-events-none">
              <motion.path
                initial={{ d: initialPath }}
                exit={{ d: targetPath }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                fill="#1C1D20"
              />
            </svg>
          </>
        )}
      </motion.div>
    );
  }