"use client";

import React, { useEffect, useState } from "react";
import { TransitionLink as Link } from "./PageTransition";
import { motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import { site } from "@/data/site";
import { useScrollLock } from "./SmoothScroll";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Work", href: "/work" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function NavMenu({ setIsActive }) {
  const [windowHeight, setWindowHeight] = useState(0);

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
        <div className="flex h-full flex-col p-8 pt-24 md:p-24 md:pt-28">
          <div className="flex flex-col gap-10">
            <p className="border-b border-gray-700 pb-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Navigation
            </p>
            <div className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <NavLink
                  key={link.title}
                  title={link.title}
                  href={link.href}
                  index={i}
                  onClick={() => setIsActive(false)}
                />
              ))}
            </div>
          </div>

          {/* SOCIALS: tepat di bawah link menu */}
          <div className="mt-12 md:mt-16">
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Socials
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-[13px]">
              {site.socials.map((social) => (
                <Magnetic key={social.label} strength={0.3}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-block text-white transition-transform duration-300 ease-out hover:-translate-y-0.5 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:after:scale-x-100"
                  >
                    {social.label}
                  </a>
                </Magnetic>
              ))}
            </div>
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