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
import { usePageTransition } from "@/components/PageTransition";
import { useScrollLock } from "@/components/SmoothScroll";

export default function Home() {
  // Sapaan "Hello" hanya diputar saat situs pertama kali dibuka di beranda.
  // Kalau datang dari halaman lain lewat transisi, langsung tampil tanpa intro.
  const { introDone, setIntroDone } = usePageTransition();
  const [playedIntro] = useState(!introDone);
  const [isLoading, setIsLoading] = useState(!introDone);

  // Scroll terkunci selama sapaan intro berjalan
  useScrollLock(isLoading);

  useEffect(() => {
    if (!isLoading) {
      document.body.style.overflowY = "auto";
      return;
    }
    document.body.style.overflowY = "hidden";
    window.scrollTo(0, 0);
  }, [isLoading]);

  return (
    <main className="relative bg-[#1C1D20]">
      <AnimatePresence mode="wait">
        {isLoading && (
          <Intro
            onFinish={() => {
              setIsLoading(false);
              setIntroDone(true);
            }}
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={playedIntro ? { y: "100vh" } : false}
        animate={{ y: isLoading ? "100vh" : "0" }}
        transition={{
          duration: 1.2,
          ease: [0.76, 0, 0.24, 1],
          delay: 0.1,
        }}
        className="relative z-10 bg-white"
      >
        {playedIntro && !isLoading && <Curve />}

        <Navbar />
        <Hero isLoading={isLoading} />
        <About />
        <RecentWork />
        <div className="hidden md:block">
          <WorkGallery />
        </div>
      </motion.div>

      <Footer />
    </main>
  );
}