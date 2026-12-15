"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";

export default function LocationPill() {
  const { t } = useLanguage();

  // "Located\nin\nIndonesia" -> tiga baris; baris terakhir (nama negara) lebih tipis
  const lines = t("hero.locatedIn").split("\n");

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
          {lines.map((line, index) => (
            <span
              key={index}
              className={index === lines.length - 1 ? "block font-normal" : "block"}
            >
              {line}
            </span>
          ))}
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
              duration: 12,
              ease: "linear",
            }}
            className="relative w-full h-full"
          >
            <Image
              src="/bumi.png"
              alt=""
              fill
              sizes="80px"
              className="object-cover p-1"
              priority
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}