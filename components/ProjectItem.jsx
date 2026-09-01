"use client";

import { motion, useTransform } from "framer-motion";

export default function ProjectSlide({ project, index, progress }) {
  // Parallax: Setiap elemen punya kecepatan berbeda
  const textX = useTransform(progress, [0, 1], [0, index * -150]); // Teks paling cepat
  const imgX = useTransform(progress, [0, 1], [0, index * -50]);   // Gambar medium

  return (
    <div className="relative h-screen w-[100vw] flex items-center justify-center px-[10vw]">
      <div className="relative w-full flex flex-col md:flex-row items-end gap-10">
        
        {/* NOMOR PROYEK (Background Layer) */}
        <motion.span 
          className="absolute -top-20 -left-10 text-[15vw] font-bold text-white/5 italic select-none"
        >
          {project.id}
        </motion.span>

        {/* GAMBAR UTAMA */}
        <motion.div 
          style={{ x: imgX }}
          className="relative w-full h-[60vh] md:w-[45vw] overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
        >
          <img 
            src={project.src} 
            alt={project.title} 
            className="w-full h-full object-cover scale-110" 
          />
        </motion.div>

        {/* INFO PROYEK */}
        <motion.div style={{ x: textX }} className="z-10 text-white">
          <h2 className="text-[7vw] leading-none font-light mb-4 uppercase tracking-tighter">
            {project.title}
          </h2>
          <p className="text-lg font-mono text-neutral-400 uppercase tracking-widest">
            — {project.category}
          </p>
        </motion.div>

      </div>
    </div>
  );
}