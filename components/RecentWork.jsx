"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";

const projects = [
  { title: "Kelas Menulis", category: "Design & Development", src: "project4.png", color: "#EFEFEF" },
  { title: "Ameera", category: "Design & Development", src: "project3.png", color: "#8C8C8C" },
  { title: "Prodictor AI", category: "Design & Development", src: "project2.png", color: "#1C1D20" },
  { title: "Agung Toyota - Riau", category: "Design & Development", src: "project1.png", color: "#706D63" },
];

export default function RecentWork() {
  const [modal, setModal] = useState({ active: false, index: 0 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Efek "Berat" (Inertia): Stiffness rendah (gerakan lambat mulai) & Damping pas (tidak memantul)
  const springConfig = { stiffness: 120, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Kursor magnetik: Pakai spring yang sedikit berbeda agar terasa "mengejar" modal
  const cursorSpringConfig = { stiffness: 250, damping: 25 };
  const cursorX = useSpring(mouseX, cursorSpringConfig);
  const cursorY = useSpring(mouseY, cursorSpringConfig);

  useEffect(() => {
    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", moveMouse);
    return () => window.removeEventListener("mousemove", moveMouse);
  }, [mouseX, mouseY]);

  return (
    <section className="bg-white py-32 px-[5vw]">
      <div className="max-w-7xl mx-auto">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-10">
          Recent Work
        </p>

        <div className="flex flex-col border-t border-gray-200">
          {projects.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => setModal({ active: true, index })}
              onMouseLeave={() => setModal({ active: false, index })}
              className="group flex w-full items-center justify-between border-b border-gray-200 py-12 transition-all duration-500 hover:px-10 cursor-none"
            >
              <h2 className="text-[6vw] font-normal leading-none transition-all duration-500 group-hover:text-gray-400">
                {project.title}
              </h2>
              <p className="text-lg font-light transition-all duration-500 group-hover:text-gray-400">
                {project.category}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL BESAR & FULL (Grey Frame) */}
      <motion.div
        style={{ left: smoothX, top: smoothY }}
        initial={{ scale: 0, x: "-50%", y: "-50%" }}
        animate={{ 
          scale: modal.active ? 1 : 0,
          transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] }
        }}
        // Ukuran diperbesar untuk kesan "Full" sesuai gambar
        className="pointer-events-none fixed z-50 h-[350px] w-[500px] overflow-hidden bg-[#333] shadow-2xl"
      >
        <div
          className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ transform: `translateY(${modal.index * -100}%)` }}
        >
          {projects.map((project, i) => (
            <div 
              key={i} 
              className="flex h-full w-full items-center justify-center overflow-hidden p-10"
              style={{ backgroundColor: project.color }}
            >
              <div className="relative h-full w-full shadow-2xl">
                <Image 
                  src={`/${project.src}`} 
                  fill 
                  alt={project.title} 
                  className="object-cover" 
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* VIEW MAGNET (Mengejar/Ngejar) */}
      <motion.div
        style={{ left: cursorX, top: cursorY }}
        initial={{ scale: 0, x: "-50%", y: "-50%" }}
        animate={{ 
          scale: modal.active ? 1 : 0,
          transition: { duration: 0.3, ease: "easeOut" }
        }}
        // Z-Index 60 agar di depan gambar, warna biru elektrik
        className="pointer-events-none fixed z-[60] flex h-24 w-24 items-center justify-center rounded-full bg-[#1C5DFF] text-white text-sm font-semibold shadow-xl"
      >
        View
      </motion.div>
    </section>
  );
}