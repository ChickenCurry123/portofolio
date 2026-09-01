"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function LocationPill() {
  return (
    <div className="relative -top-4">
      <div
        className="
          flex items-center gap-10
          bg-[#272b2c]
          text-white
          pl-24 pr-12
          py-4
          rounded-full
          shadow-2xl
        "
      >
        {/* TEXT */}
        <div className="text-[18px] leading-tight font-medium">
          Located <br />
          in <br />
          <span className="font-normal">Indonesia</span>
        </div>

        {/* GLOBE CONTAINER */}
        <div
          className="
            w-20 h-20
            bg-[#9ea3a3]
            rounded-full
            flex items-center justify-center
            shrink-0
            overflow-hidden 
            relative
          "
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 12, // Diperlambat sedikit agar lebih elegan
              ease: "linear",
            }}
            className="relative w-full h-full"
          >
            <Image
              src="/bumi.png"
              alt="Bumi"
              fill
              className="object-cover p-1" // p-1 memberikan sedikit border agar tidak terlalu mepet
              priority
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}