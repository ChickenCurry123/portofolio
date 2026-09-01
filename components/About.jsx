"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import { useRef, useState } from "react";

export default function About() {
  const container = useRef(null);

  const phrase =
    "Helping brands to stand out in the digital age. Together we will set the new status quo. No nonsense, always on the cutting edge.";

  const words = phrase.split(" ");

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yBola = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const scaleLine = useTransform(scrollYProgress, [0.1, 0.45], [0, 1]);

  /* MAGNET LOGIC */
  const buttonRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const quickX = useSpring(mouseX, {
    stiffness: 150,
    damping: 15,
  });

  const quickY = useSpring(mouseY, {
    stiffness: 150,
    damping: 15,
  });

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;

    const { left, top, width, height } =
      buttonRef.current.getBoundingClientRect();

    mouseX.set((e.clientX - (left + width / 2)) * 0.35);
    mouseY.set((e.clientY - (top + height / 2)) * 0.35);
  };

  return (
    <section
      ref={container}
      className="relative w-full bg-white text-black px-[6vw] pt-60 pb-16 overflow-hidden"
    >
      {/* BACKGROUND ABOUT */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -50]) }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span className="text-[22vw] font-semibold uppercase text-black/[0.025] blur-[1px] select-none">
          About
        </span>
      </motion.div>

      <div className="max-w-[1100px] mx-auto relative z-10">
        <motion.div style={{ y: yText }}>

          {/* KALIMAT BESAR */}
          <div className="flex flex-wrap gap-x-[0.3em] gap-y-[0.2em] mb-12 w-full cursor-default">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden py-2">
                <motion.span
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.02,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                  className="block text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.1] font-medium"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          <div className="relative w-full h-px bg-neutral-200 mb-10">
            <motion.div
              style={{ scaleX: scaleLine, transformOrigin: "left" }}
              className="absolute inset-0 bg-neutral-800"
            />
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-16">
            <div className="space-y-10">

              {/* PARAGRAF */}
              <p className="max-w-md text-[18px] leading-[1.6] text-neutral-600 italic">
                The combination of my passion for design, code & interaction
                positions me in a unique place in the web design world.
              </p>

              {/* GRID INFO */}
              <div className="grid grid-cols-2 gap-x-12 gap-y-8 text-[13px]">
                {[
                  ["Location", "Jakarta, ID"],
                  ["Focus", "Fullstack Development"],
                  ["Status", "Available"],
                  ["Exp.", "1+ Years"],
                ].map(([label, value]) => (
                  <div key={label} className="group w-fit">
                    <p className="uppercase tracking-widest text-neutral-400 mb-1">
                      {label}
                    </p>

                    <p className="font-medium text-black">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* MAGNET BUTTON */}
            <motion.div style={{ y: yBola }} className="mt-32">
              <motion.div
                ref={buttonRef}
                style={{ x: quickX, y: quickY }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => {
                  setIsHovered(false);
                  mouseX.set(0);
                  mouseY.set(0);
                }}
                className="relative flex h-52 w-52 items-center justify-center rounded-full bg-[#1C1D20] overflow-hidden shadow-xl cursor-pointer"
              >
                <motion.div
                  animate={{ y: isHovered ? "0%" : "100%" }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 bg-[#455CE9]"
                />

                <span className="relative z-10 text-white text-[18px]">
                  About me
                </span>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}