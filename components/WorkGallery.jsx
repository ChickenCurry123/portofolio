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

  return (
    <section
      ref={container}
      className="relative z-10 bg-[#f1f1f1] py-[15vh]"
    >
      <div className="flex flex-col gap-[3vw]">
        <motion.div style={{ x: x1 }} className="flex gap-[3vw] w-[200vw] -ml-[10vw]">
          {row1.map((p, i) => (
            <ProjectCard key={`r1-${i}`} project={p} />
          ))}
        </motion.div>

        <motion.div style={{ x: x2 }} className="flex gap-[3vw] w-[200vw] -ml-[40vw]">
          {row2.map((p, i) => (
            <ProjectCard key={`r2-${i}`} project={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.div className="relative w-[28vw] min-w-[380px] flex-shrink-0 group cursor-pointer">
      <div
        className="relative aspect-[16/9] flex items-center justify-center overflow-hidden rounded-sm"
        style={{ backgroundColor: project.color }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[80%] h-[80%] shadow-lg overflow-hidden rounded-sm"
        >
          <Image
            src={project.src}
            alt={project.title}
            fill
            className="object-cover"
            sizes="30vw"
          />
        </motion.div>
      </div>

      <div className="mt-4 inline-block">
        <motion.h3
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