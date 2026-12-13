"use client";

import React, { useEffect, useState } from "react";
import { TransitionLink as Link } from "./PageTransition";
import { motion } from "framer-motion";
import { site } from "@/data/site";
import { useScrollLock } from "./SmoothScroll";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";

// `key` = nama di kamus bahasa (locales/*.json, bagian "navigation")
const navLinks = [
  { key: "home", href: "/" },
  { key: "work", href: "/work" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];

export default function NavMenu({ setIsActive }) {
  const [windowHeight, setWindowHeight] = useState(0);
  const { t } = useLanguage();

  // Menu ini hanya dirender saat terbuka, jadi scroll terkunci selama menu tampil
  useScrollLock(true);

  useEffect(() => {
    const setHeight = () => setWindowHeight(window.innerHeight);
    setHeight();
    window.addEventListener("resize", setHeight);
    
    // Lock scroll agar tidak nabrak konten belakang saat terbuka
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("resize", setHeight);
      document.body.style.overflow = "auto";
    };
  }, []);

  const createPath = (x) => `
    M 100 0
    L 100 ${windowHeight}
    Q ${x} ${windowHeight / 2} 100 0
  `;

  const curveAnim = {
    initial: { d: createPath(-100) },
    enter: {
      d: createPath(100),
      transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
    },
    exit: {
      d: createPath(-100),
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
    },
  };

  if (!windowHeight) return null;

  return (
    <>
      {/* OVERLAY: Membuat layar belakang menggelap halus */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "linear" }}
        onClick={() => setIsActive(false)}
        className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-[2px]"
      />

      {/* NAV MENU PANEL */}
      <motion.div
        initial={{ x: "calc(100% + 100px)" }}
        animate={{ x: "0%" }}
        exit={{ x: "calc(100% + 100px)" }}
        transition={{ 
          duration: 0.8, 
          ease: [0.76, 0, 0.24, 1] // Easing Dennis Snellenberg (Slow-Fast-Slow)
        }}
        className="fixed right-0 top-0 z-[100] h-dvh w-full max-w-[600px] bg-[#1C1D20] text-white shadow-2xl"
      >
        <div className="flex h-full flex-col justify-between p-8 md:p-24">
          <div className="mt-16 flex flex-col gap-10">
            <p className="border-b border-gray-700 pb-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
              {t("navigation.title")}
            </p>
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <NavLink
                  key={link.key}
                  title={t(`navigation.${link.key}`)}
                  href={link.href}
                  index={i}
                  onClick={() => setIsActive(false)}
                />
              ))}
            </div>
          </div>

          {/* Bawah: socials di kiri, tombol bahasa di kanan. Sengaja jauh dari tombol X
              di pojok kanan atas, yang area kliknya lebih besar dari lingkaran yang terlihat. */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
          <div className="flex gap-5 text-[11px] uppercase text-gray-400 md:gap-8">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer border-b border-transparent transition hover:border-white hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
          <LanguageSwitcher tone="text-gray-400" dotTone="bg-white" />
          </div>
        </div>

        {/* SVG CURVE */}
        <svg
          className="pointer-events-none absolute top-0 -left-[99px]"
          width="100"
          height={windowHeight}
          viewBox={`0 0 100 ${windowHeight}`}
          preserveAspectRatio="none"
        >
          <motion.path
            variants={curveAnim}
            initial="initial"
            animate="enter"
            exit="exit"
            fill="#1C1D20"
          />
        </svg>
      </motion.div>
    </>
  );
}

function NavLink({ title, href, index, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href={href} label={title} onClick={onClick} className="block">
      <motion.div
        className="group relative flex h-[64px] cursor-pointer md:h-[80px] items-center"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 80, opacity: 0 }}
        transition={{
          delay: 0.1 + index * 0.05,
          duration: 0.5,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <motion.div
          animate={{ scale: hovered ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          className="absolute -left-10 h-2.5 w-2.5 rounded-full bg-white"
        />
        <motion.div
          animate={{ x: hovered ? 25 : 0 }}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
          className="text-5xl font-light md:text-7xl"
        >
          <span className="transition-all duration-500 group-hover:italic">
            {title}
          </span>
        </motion.div>
      </motion.div>
    </Link>
  );
}