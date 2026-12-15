"use client";

import { motion, useMotionValue, useSpring, AnimatePresence, useScroll } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { TransitionLink as Link } from "./PageTransition";
import NavMenu from "./NavMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";

// `key` = nama di kamus bahasa (locales/*.json, bagian "navigation")
const menuItems = [
  { key: "home", href: "/" },
  { key: "work", href: "/work" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];

export default function Navbar({ dark = false }) {
  // dark = true untuk halaman berlatar terang (teks jadi gelap)
  const tone = dark ? "text-[#1C1D20]" : "text-white";
  const dotTone = dark ? "bg-[#1C1D20]" : "bg-white";
  const { t } = useLanguage();

  const [active, setActive] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => setIsScrolled(latest > 100));
  }, [scrollY]);

  return (
    <>
      <AnimatePresence mode="wait">
        {!isScrolled && !isOpen && (
          <motion.nav
            key="full-nav"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed top-0 left-0 w-full z-50 px-5 py-6 md:px-[6vw] md:py-10 flex justify-between items-center pointer-events-auto"
          >
            {/* LOGO SECTION */}
            <div className="md:translate-y-3">
              <Link href="/" label={t("navigation.home")}>
                <MagneticLogo tone={tone} />
              </Link>
            </div>

            {/* NAV LINKS */}
            <div className="relative hidden gap-12 translate-y-5 md:flex">
              {menuItems.slice(1).map((item) => {
                const label = t(`navigation.${item.key}`);
                return (
                  <Link key={item.key} href={item.href} label={label}>
                    <MagneticItem label={label} active={active} setActive={setActive} tone={tone} dotTone={dotTone}>
                      {label}
                    </MagneticItem>
                  </Link>
                );
              })}

              {/* Tombol bahasa: melayang di kiri "Work" (absolute), jadi tidak
                  menambah lebar barisan dan link tidak bergeser dari posisi semula. */}
              <LanguageSwitcher
                tone={tone}
                dotTone={dotTone}
                className="absolute right-full top-1/2 mr-12 -translate-y-1/2"
              />
            </div>

            {/* MOBILE: satu tombol "Menu" menggantikan tiga link */}
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={t("navigation.openMenu")}
              className={`flex items-center gap-2 text-base font-medium md:hidden ${tone}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${dotTone}`} />
              {t("navigation.menu")}
            </button>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* BUBBLE MENU TOGGLE */}
      <AnimatePresence>
        {(isScrolled || isOpen) && (
          <motion.div
            key="bubble-container"
            className="fixed top-0 right-0 z-[9999] pointer-events-auto"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{
              scale: 0,
              transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] }
            }}
            transition={{ type: "spring", stiffness: 150, damping: 20, mass: 0.8 }}
            onClick={() => setIsOpen(!isOpen)}
          >
            <BubbleMenu isOpen={isOpen} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {isOpen && <NavMenu setIsActive={setIsOpen} />}
      </AnimatePresence>
    </>
  );
}

/* ---------- MAGNETIC LOGO ---------- */
function MagneticLogo({ tone }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22 });
  const springY = useSpring(y, { stiffness: 280, damping: 22 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.7);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.7);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
        setHover(false);
      }}
      style={{ x: springX, y: springY }}
      className="relative inline-block cursor-pointer h-[1.5em]"
    >
      <span className="opacity-0 whitespace-nowrap text-lg font-medium px-2">
        © Raihan Ramadhan
      </span>

      <AnimatePresence mode="wait">
        <motion.span
          key={hover ? "hover" : "default"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className={`absolute left-0 top-0 ${tone} text-lg font-medium whitespace-nowrap px-2`}
        >
          {hover ? "© Raihan Ramadhan" : "© Code By Raihan"}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------- BUBBLE MENU ---------- */
function BubbleMenu({ isOpen }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 20, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 20, mass: 0.1 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((clientX - (left + width / 2)) * 0.5);
    y.set((clientY - (top + height / 2)) * 0.5);
  };

  return (
    <div
      className="relative p-4 md:p-10 flex items-center justify-center"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
        setHovered(false);
      }}
      onMouseEnter={() => setHovered(true)}
    >
      <motion.div
        ref={ref}
        style={{ x: springX, y: springY }}
        className="relative w-16 h-16 md:w-24 md:h-24 bg-[#1C1D20] rounded-full flex items-center justify-center overflow-hidden shadow-2xl border border-white/10 cursor-pointer"
      >
        <motion.div
          animate={{ scale: hovered ? 1.1 : 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: (hovered || isOpen) ? "0%" : "100%" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 bg-[#455CE9]"
          />

          <div className="relative z-10 flex flex-col gap-[6px]">
            <motion.div
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 4 : 0 }}
              className="w-6 md:w-8 h-[2px] bg-white"
            />

            <motion.div
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -4 : 0 }}
              className="w-6 md:w-8 h-[2px] bg-white"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ---------- MAGNETIC ITEM ---------- */
function MagneticItem({ children, active, setActive, label, tone, dotTone }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 350, damping: 22 });
  const springY = useSpring(y, { stiffness: 350, damping: 22 });

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseEnter={() => setActive(label)}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
        setActive(null);
      }}
      style={{ x: springX, y: springY }}
      className="relative cursor-pointer px-2"
    >
      <span className={`${tone} text-lg font-medium block`}>
        {children}
      </span>

      <AnimatePresence>
        {active === label && (
          <motion.span
            layoutId="dot"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className={`absolute left-1/2 -bottom-4 w-1.5 h-1.5 ${dotTone} rounded-full`}
            style={{ translateX: "-50%" }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}