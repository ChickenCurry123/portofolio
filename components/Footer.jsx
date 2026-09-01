"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";

function Magnetic({ children }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });
  const y = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    x.set((clientX - (left + width / 2)) * 0.3);
    y.set((clientY - (top + height / 2)) * 0.3);
  };

  return (
    <motion.div style={{ x, y }} ref={ref} onMouseMove={handleMouseMove} onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

export default function Footer() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"]
  });

  // Efek lengkung: val 100 artinya sangat melengkung, val 0 artinya lurus
const curve = useSpring(
  useTransform(scrollYProgress, [0, 1], [80, 0]),
  { stiffness: 120, damping: 20 }
);


  
  // Konten ditarik dari bawah ke atas agar terasa "ikut naik"
  const y = useTransform(scrollYProgress, [0, 1], [-300, 0]);

  return (
    <footer ref={container} className="relative z-0 bg-[#1C1D20] text-white">
      {/* SVG LENGKUNGAN 
         Kita beri h-[150px] dan top-[-149px] supaya ada ruang 
         buat lengkungan bernafas tanpa terpotong garis lurus.
      */}
      {/* CURVED REVEAL */}
<div className="absolute -top-[200px] left-0 w-full h-[200px] overflow-hidden pointer-events-none z-0">
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    className="w-full h-full"
  >
    <motion.path
      fill="#1C1D20"
      d={useTransform(curve, (v) => `
        M0 100
        Q50 ${100 - v} 100 100
        L100 0
        L0 0
        Z
      `)}
    />
  </svg>
</div>


      {/* KONTEN UTAMA */}
      <motion.div 
        style={{ y }} 
        className="max-w-[1400px] mx-auto px-[6vw] py-24 min-h-screen flex flex-col justify-between relative z-20"
      >
        <div className="pt-20">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 rounded-full bg-neutral-800 border border-neutral-700" />
            <h2 className="text-[clamp(3.5rem,10vw,8rem)] leading-[0.9] font-light">
              Let&apos;s work <br /> together
            </h2>
          </div>
          
          <div className="h-px w-full bg-neutral-800 mb-12" />

          <div className="flex flex-wrap gap-4">
            <Magnetic>
              <a href="mailto:m.raihan.r0111@gmail.com" className="group relative overflow-hidden px-10 py-6 border border-neutral-700 rounded-full text-lg block transition-all duration-500">
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">m.raihan.r0111@gmail.com</span>
                <div className="absolute inset-0 bg-[#455CE9] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </a>  
            </Magnetic>
            <Magnetic>
              <a href="tel:+62895603005825" className="group relative overflow-hidden px-10 py-6 border border-neutral-700 rounded-full text-lg block transition-all duration-500">
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">+62 895 6030 05825</span>
                <div className="absolute inset-0 bg-[#455CE9] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-10 text-sm text-neutral-500 uppercase tracking-widest pt-20">
          <div className="flex gap-10">
            <Magnetic><a href="#" className="hover:text-white transition-colors">Instagram</a></Magnetic>
            <Magnetic><a href="#" className="hover:text-white transition-colors">LinkedIn</a></Magnetic>
          </div>
          <div className="text-right">
            <p className="opacity-40 mb-1">© 2026 EDITION</p>
            <p className="text-white font-medium uppercase">Raihan Ramadhan</p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}1  