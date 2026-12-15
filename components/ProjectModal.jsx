"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";

const easing = [0.76, 0, 0.24, 1];

/**
 * Preview project yang mengikuti kursor (desktop saja).
 *
 * Props:
 *  - projects : array project ({ title, image, color })
 *  - active   : true kalau preview harus tampil
 *  - index    : index project yang sedang di-hover
 *
 * Komponen ini mendengarkan mouse sendiri, jadi induknya cukup mengatur
 * `active` dan `index` saja.
 */
export default function ProjectModal({ projects, active, index }) {
  const { t } = useLanguage();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Preview paling lambat, label "View" lebih cepat: gerakannya terasa berlapis.
  const modalX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.5 });
  const modalY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.5 });
  const cursorX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.3 });
  const cursorY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.3 });

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  // Saat preview baru muncul, langsung loncat ke posisi kursor
  // supaya tidak "terbang" dari pojok kiri atas.
  useEffect(() => {
    if (!active) return;
    modalX.jump(mouseX.get());
    modalY.jump(mouseY.get());
    cursorX.jump(mouseX.get());
    cursorY.jump(mouseY.get());
  }, [active, mouseX, mouseY, modalX, modalY, cursorX, cursorY]);

  const safeIndex = Math.min(index, Math.max(projects.length - 1, 0));

  return (
    <>
      {/* PREVIEW */}
      <motion.div
        style={{ left: modalX, top: modalY }}
        initial={{ scale: 0, x: "-50%", y: "-50%" }}
        animate={{ scale: active ? 1 : 0, x: "-50%", y: "-50%" }}
        transition={{ duration: 0.4, ease: easing }}
        className="pointer-events-none fixed z-40 hidden h-[350px] w-[400px] overflow-hidden md:block"
      >
        {/* Semua gambar ditumpuk vertikal, lalu digeser sesuai index aktif */}
        <motion.div
          animate={{ y: `${-safeIndex * 100}%` }}
          transition={{ duration: 0.6, ease: easing }}
          className="h-full w-full"
        >
          {projects.map((project) => (
            <div
              key={project.slug ?? project.title}
              className="flex h-full w-full items-center justify-center"
              style={{ backgroundColor: project.color }}
            >
              <div className="relative h-[62%] w-[72%] overflow-hidden shadow-lg">
                <Image
                  src={project.image}
                  alt={t("portfolio.previewAlt", { title: project.title })}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* LABEL "VIEW" DI KURSOR */}
      <motion.div
        style={{ left: cursorX, top: cursorY }}
        initial={{ scale: 0, x: "-50%", y: "-50%" }}
        animate={{ scale: active ? 1 : 0, x: "-50%", y: "-50%" }}
        transition={{ duration: 0.4, ease: easing }}
        className="pointer-events-none fixed z-50 hidden h-20 w-20 items-center justify-center rounded-full bg-[#455CE9] text-sm text-white md:flex"
      >
        {t("portfolio.view")}
      </motion.div>
    </>
  );
}