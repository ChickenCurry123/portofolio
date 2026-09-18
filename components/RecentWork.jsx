"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";

const projects = [
  {
    title: "Kelas Menulis",
    category: "Design & Development",
    src: "project4.png",
    color: "#EFEFEF",
  },
  {
    title: "Ameera",
    category: "Design & Development",
    src: "project3.png",
    color: "#8C8C8C",
  },
  {
    title: "Prodictor AI",
    category: "Design & Development",
    src: "project2.png",
    color: "#1C1D20",
  },
  {
    title: "Agung Toyota - Riau",
    category: "Design & Development",
    src: "project1.png",
    color: "#706D63",
  },
];

export default function RecentWork() {
  const [modal, setModal] = useState({
    active: false,
    index: 0,
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth animation untuk pergerakan modal & tombol View
  const smoothX = useSpring(mouseX, {
    stiffness: 350,
    damping: 25,
    mass: 0.2,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 350,
    damping: 25,
    mass: 0.2,
  });

  const buttonX = useSpring(mouseX, {
    stiffness: 600,
    damping: 30,
    mass: 0.1,
  });

  const buttonY = useSpring(mouseY, {
    stiffness: 600,
    damping: 30,
    mass: 0.1,
  });

  useEffect(() => {
    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveMouse, { passive: true });
    return () => window.removeEventListener("mousemove", moveMouse);
  }, [mouseX, mouseY]);

  return (
    <section className="relative w-full overflow-hidden bg-white px-[5vw] py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-500">
            Recent Work
          </p>
        </motion.div>

        <div className="flex flex-col border-t border-neutral-200">
          {projects.map((project, index) => {
            const active = modal.active && modal.index === index;
            const dimmed = modal.active && !active;

            return (
              <motion.div
                key={project.title}
                onMouseEnter={() => setModal({ active: true, index })}
                onMouseLeave={() => setModal({ active: false, index })}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex w-full cursor-none items-center justify-between overflow-hidden border-b border-neutral-200 py-12 md:py-14"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: active ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute bottom-0 left-0 right-0 h-[1px] origin-left bg-black"
                />

                <span className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none text-[9vw] font-semibold italic leading-none text-black/[0.025] md:text-[6vw]">
                  0{index + 1}
                </span>

                <motion.h2
                  animate={{
                    x: active ? 18 : 0,
                    opacity: dimmed ? 0.25 : 1,
                  }}
                  transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                  className="relative z-10 text-[6vw] font-normal leading-none tracking-[-0.04em] md:text-[5vw]"
                >
                  {project.title}
                </motion.h2>

                <motion.p
                  animate={{
                    x: active ? -10 : 0,
                    opacity: dimmed ? 0.25 : active ? 1 : 0.6,
                  }}
                  transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                  className="relative z-10 hidden text-[13px] font-light tracking-wide text-neutral-500 md:block"
                >
                  {project.category}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Kontainer Modal Luar (Frame Luar Persegi) */}
<motion.div
  style={{ left: smoothX, top: smoothY }}
  initial={{ scale: 0, opacity: 0 }}
  animate={{
    scale: modal.active ? 1 : 0,
    opacity: modal.active ? 1 : 0,
  }}
  transition={{
    duration: 0.4,
    ease: [0.76, 0, 0.24, 1],
  }}
  className="pointer-events-none fixed z-40 hidden h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden shadow-2xl md:flex"
>
  <motion.div
    animate={{ y: `${modal.index * -25}%` }}
    transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
    className="absolute left-0 top-0 h-[400%] w-full"
  >
    {projects.map((project) => (
      <div
        key={project.title}
        className="relative flex h-[25%] w-full items-center justify-center p-12 overflow-hidden"
        style={{ backgroundColor: project.color }}
      >
        {/* Inner Frame Gambar Persegi Panjang dengan Aspect Ratio Lanskap */}
        <div className="relative aspect-[16/9] w-full overflow-hidden shadow-md">
          <Image
            src={`/${project.src}`}
            alt={project.title}
            fill
            sizes="350px"
            className="object-cover"
          />
        </div>
      </div>
    ))}
  </motion.div>
</motion.div>

      {/* Tombol View Bulat Biru di Tengah */}
      <motion.div
        style={{ left: buttonX, top: buttonY }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: modal.active ? 1 : 0,
          opacity: modal.active ? 1 : 0,
        }}
        transition={{
          duration: 0.3,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="pointer-events-none fixed z-50 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#455CE9] text-[14px] font-normal tracking-tight text-white shadow-xl md:flex"
      >
        View
      </motion.div>
    </section>
  );
}