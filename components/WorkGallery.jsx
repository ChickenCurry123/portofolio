"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const row1 = [
  { title: "é", src: "/w1.png", color: "#E1E1E1" },
  { title: "•", src: "/w2.png", color: "#D6D6D6" },
  { title: "€", src: "/w3.png", color: "#E7E7E7" },
  { title: "¥", src: "/w4.png", color: "#D4D4D4" },
];

const row2 = [
  { title: "²", src: "/w5.png", color: "#212121" },
  { title: "£", src: "/w6.png", color: "#EFEFEF" },
  { title: "©", src: "/w7.png", color: "#DEDEDE" },
  { title: "→", src: "/w8.png", color: "#2C2C2C" },
];

export default function WorkGallery() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const curveHeight = useTransform(scrollYProgress, [0.6, 1], [0, 100]);

  return (
    <section 
      ref={container} 
      className="relative z-10 bg-[#f1f1f1] py-[15vh] overflow-visible"
    >
      <div className="flex flex-col gap-[3vw] mb-[10vh]">
        <motion.div style={{ x: x1 }} className="flex gap-[3vw] w-[200vw] -ml-[10vw]">
          {row1.map((p, i) => <ProjectCard key={`r1-${i}`} project={p} />)}
        </motion.div>

        <motion.div style={{ x: x2 }} className="flex gap-[3vw] w-[200vw] -ml-[40vw]">
          {row2.map((p, i) => <ProjectCard key={`r2-${i}`} project={p} />)}
        </motion.div>
      </div>

      <div className="absolute left-0 w-full h-[150px] pointer-events-none">
        <svg 
          width="100%" height="100%" viewBox="0 0 100 100" 
          preserveAspectRatio="none" className="absolute top-0"
        >
          <motion.path 
            d={useTransform(curveHeight, (h) => `M0 0 Q50 ${h} 100 0 V100 H0 Z`)}
            fill="#f1f1f1"
          />
        </svg>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    // Kita tambahkan group pada container utama agar hover trigger bisa dari area mana saja di kartu
    <motion.div 
      className="relative w-[28vw] min-w-[380px] flex-shrink-0 group cursor-pointer"
    >
      <div 
        className="relative aspect-[16/9] flex items-center justify-center overflow-hidden rounded-sm"
        style={{ backgroundColor: project.color }}
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[80%] h-[80%] shadow-lg overflow-hidden rounded-sm"
        >
          <Image src={project.src} alt={project.title} fill className="object-cover" sizes="30vw" />
        </motion.div>
      </div>
      
      <div className="mt-4 inline-block">
        <motion.h3 
          // Efek rotasi saat kursor masuk ke area ProjectCard (group-hover)
          // Atau bisa langsung pakai whileHover di sini
          whileHover={{ rotate: 360, scale: 1.2 }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="text-[2vw] font-medium text-black tracking-tight origin-center inline-block"
        >
          {project.title}
        </motion.h3>
      </div>
    </motion.div>
  );
}