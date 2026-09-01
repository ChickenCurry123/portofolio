"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import WorkIntro from "@/components/WorkIntro"; // Intro dengan tulisan "Work"
import Navbar from "@/components/Navbar";
import Curve from "@/components/Curve";
import Footer from "@/components/Footer";

const allProjects = [
  { title: "Fabric", src: "/w1.png", color: "#E1E1E1", category: "Interaction & Design" },
  { title: "Atypaly", src: "/w2.png", color: "#D6D6D6", category: "Development" },
  { title: "Stockholm", src: "/w3.png", color: "#E7E7E7", category: "Brand Identity" },
  { title: "One Degree", src: "/w4.png", color: "#D4D4D4", category: "Design" },
  { title: "Powertrain", src: "/w5.png", color: "#212121", category: "Full Stack" },
  { title: "Bestsmile", src: "/w6.png", color: "#EFEFEF", category: "E-commerce" },
];

export default function WorkPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Mencegah scroll saat loading intro
    document.body.style.overflow = isLoading ? "hidden" : "auto";
    if (isLoading) {
      window.scrollTo(0, 0);
    }
  }, [isLoading]);

  return (
    <main className="relative bg-[#1C1D20]">
      {/* Intro Animasi Elastis Khusus Work */}
      <AnimatePresence mode="wait">
        {isLoading && <WorkIntro onFinish={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Konten Utama yang terangkat setelah intro selesai */}
      <motion.div
        initial={{ y: "100vh" }}
        animate={{ y: isLoading ? "100vh" : "0" }}
        transition={{ 
          duration: 1.2, 
          ease: [0.76, 0, 0.24, 1],
          delay: 0.1 
        }}
        className="relative z-10 bg-[#f1f1f1]"
      >
        <Navbar />

        {/* HEADER SECTION */}
        <section className="px-[5vw] pt-[25vh] pb-[10vh]">
          <div className="max-w-[1400px] mx-auto">
            <motion.h1 
              initial={{ y: 80, opacity: 0 }}
              animate={!isLoading ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay: 1 }}
              className="text-[10vw] leading-[0.85] font-medium tracking-tighter text-[#1C1D20]"
            >
              Work
            </motion.h1>
          </div>
        </section>

        {/* PROJECT LIST SECTION */}
        <section className="px-[5vw] py-10">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20">
            {allProjects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </section>

        {/* LENGKUNGAN DINAMIS SAAT SCROLL */}
        <Curve />
      </motion.div>

      {/* FOOTER TETAP DI BAWAH Z-10 */}
      <Footer />
    </main>
  );
}

function ProjectCard({ project, index }) {
  return (  
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index % 2 * 0.1 }}
      className="group cursor-pointer"
    >
      <div 
        className="relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center transition-transform duration-500 ease-out"
        style={{ backgroundColor: project.color }}
      >
        <div className="relative w-[80%] h-[70%] transition-transform duration-700 group-hover:scale-105">
          <Image 
            src={project.src} 
            alt={project.title} 
            fill 
            className="object-cover shadow-2xl"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-2">
        <h2 className="text-4xl font-medium border-b border-gray-300 pb-4 tracking-tight">{project.title}</h2>
        <div className="flex justify-between text-sm text-gray-600 uppercase tracking-widest mt-2">
          <span>{project.category}</span>
          <span>© 2026</span>
        </div>
      </div>
    </motion.div>
  );
}