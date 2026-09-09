  "use client";
  import { motion } from "framer-motion";
  import { useEffect, useState } from "react";

  const greetings = ["• Hello", "• Bonjour", "• Ciao", "• Olá", "• 안녕하세요", "• Kon'nichiwa", "• Nǐ hǎo", "• Annyeong", "• Hallo"];

  export default function Intro({ onFinish }) {
    const [index, setIndex] = useState(0);
    // Inisialisasi dengan 0 agar tidak error/merah saat Server-Side Rendering
    const [dimension, setDimension] = useState({ width: 0, height: 0 });

    useEffect(() => {
      // Fungsi resize untuk mengambil ukuran layar yang valid
      const resize = () => {
        setDimension({ width: window.innerWidth, height: window.innerHeight });
      };

      resize();
      window.addEventListener("resize", resize);

      if (index < greetings.length - 1) {
        const delay = index === 0 || index === greetings.length - 2 ? 1000 : 150;
        const timeout = setTimeout(() => setIndex(i => i + 1), delay);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => onFinish(), 1000);
        return () => clearTimeout(timeout);
      }
    }, [index, onFinish]);

    // Path awal: Dasar melengkung ke bawah (cembung)
    const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
    
    // Path akhir: Dasar melengkung ke ATAS (cekung) untuk efek elastis saat naik
    const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

    return (
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C1D20]"
        exit={{ y: "-100vh" }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
      >
        {/* Hanya render jika dimensi sudah terdeteksi untuk menghindari error path */}
        {dimension.width > 0 && (
          <>
            <motion.h1
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -80 }}
              transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
              className="text-white text-7xl font-medium z-[110] pointer-events-none"
            >
              {greetings[index]}
            </motion.h1>

            <svg className="absolute top-0 w-full h-[calc(100%+300px)] pointer-events-none">
              <motion.path
                initial={{ d: initialPath }}
                exit={{ d: targetPath }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                fill="#1C1D20"
              />
            </svg>
          </>
        )}
      </motion.div>
    );
  }