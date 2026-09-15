"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Intro from "@/components/Intro";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import RecentWork from "@/components/RecentWork";
import WorkGallery from "@/components/WorkGallery";
import Footer from "@/components/Footer";
import Curve from "@/components/Curve";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflowY = isLoading ? "hidden" : "auto";
    if (isLoading) {
      window.scrollTo(0, 0);
    }
  }, [isLoading]);

  return (
    <main className="relative bg-[#1C1D20]">
      {/* GlobalScramble dihapus agar tidak ada deteksi kursor untuk efek scramble */}

      <AnimatePresence mode="wait">
        {isLoading && <Intro onFinish={() => setIsLoading(false)} />}
      </AnimatePresence>

      <motion.div
        initial={{ y: "100vh" }}
        animate={{ y: isLoading ? "100vh" : "0" }}
        transition={{ 
          duration: 1.2, 
          ease: [0.76, 0, 0.24, 1],
          delay: 0.1 
        }}
        className="relative z-10 bg-white"
      >
        {!isLoading && <Curve />}

        {/* Semua komponen di bawah sekarang akan menampilkan teks statis biasa */}
        <Navbar />
        <Hero isLoading={isLoading} />
        <About />
        <RecentWork />
        <WorkGallery />
      </motion.div>

      <Footer />
    </main>
  );
}