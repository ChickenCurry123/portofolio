"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Magnetic from "@/components/Magnetic";
import { TransitionLink, usePageTransition } from "@/components/PageTransition";
import { site } from "@/data/site";

const easing = [0.76, 0, 0.24, 1];
const rise = [0.33, 1, 0.68, 1];

// ==========================================================
// ISI HALAMAN. Semua teks di bawah ini DRAF, edit sesukamu.
// Draf ini kutulis dari fakta yang ada di portofolio dan situs
// project-mu (Jakarta, Fullstack, project yayasan / dealer / crawler),
// bukan dari cerita pribadi. Tambahkan yang khas tentang dirimu.
// ==========================================================

const headline = ["I design and build", "websites people enjoy"];

const intro = [
  "I help individuals and brands around the world build a strong online identity, with websites and applications designed to meet their needs.",
  "Always exploring",
];

const services = [
  {
    title: "Design",
    text: "Layouts, typography and motion for brands that want to feel considered, not templated. Every detail is chosen, never defaulted.",
  },
  {
    title: "Development",
    text: "I build fast, reliable web applications, from interface to backend, with clean code that is easy to maintain and scale.",
  },
  {
    title: "DevOps",
    text: "I containerize, automate and deploy. CI/CD pipelines, Docker and self-hosted infrastructure keep releases smooth and systems stable.",
  },
];

const facts = [
  ["Location", site.location],
  ["Focus", site.focus],
  ["Status", site.status],
  ["Experience", site.experience],
];

export default function AboutView() {
  const { covered } = usePageTransition();
  const ready = !covered;

  // Parallax halus pada foto
  const photoRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <main className="relative bg-[#1C1D20]">
      <div className="relative z-10 bg-white text-[#1C1D20]">
        <Navbar dark />

        {/* ===== HEADER ===== */}
        <section className="px-[6vw] pt-[26vh]">
          <div className="mx-auto grid max-w-[1500px] gap-x-10 md:grid-cols-12">
            <h1 className="text-[clamp(2.5rem,5.6vw,6rem)] font-normal leading-[1.02] tracking-[-0.03em] md:col-span-9 md:col-start-2">
              {headline.map((line, i) => (
                <span key={line} className="block overflow-hidden py-[0.06em]">
                  <motion.span
                    className="block"
                    initial={{ y: "110%" }}
                    animate={ready ? { y: "0%" } : {}}
                    transition={{
                      duration: 0.9,
                      ease: easing,
                      delay: 0.1 + i * 0.1,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Garis dengan lingkaran biru yang menimpanya */}
            <div className="relative mt-[10vh] border-t border-neutral-200 md:col-span-10 md:col-start-2">
              <div className="absolute right-[6%] top-0 -translate-y-1/2">
                <Magnetic strength={0.3}>
                  <TransitionLink
                    href="/contact"
                    label="Contact"
                    className="flex h-[clamp(6.5rem,9vw,11rem)] w-[clamp(6.5rem,9vw,11rem)] items-center justify-center rounded-full bg-[#455CE9] text-center text-[clamp(0.95rem,1.2vw,1.2rem)] leading-tight text-white transition-transform duration-500 ease-out hover:scale-105"
                  >
                    Get in
                    <br />
                    touch
                  </TransitionLink>
                </Magnetic>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PERKENALAN + FOTO ===== */}
        <section className="px-[6vw] pt-[10vh]">
          <div className="mx-auto grid max-w-[1500px] gap-x-10 gap-y-12 md:grid-cols-12">
            <Reveal className="hidden md:col-span-1 md:block">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12H20M20 12L13 5M20 12L13 19"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Reveal>

            <Reveal className="space-y-6 text-[clamp(1.05rem,1.3vw,1.3rem)] leading-[1.6] md:col-span-3 md:col-start-2">
              {intro.map((paragraph, i) => (
                <p
                  key={paragraph}
                  className={i === 1 ? "text-neutral-400" : undefined}
                >
                  {paragraph}
                  {i === 1 && <SearchingDots />}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-6 md:col-start-6">
              <div
                ref={photoRef}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#9ea3a3]"
              >
                <motion.div
                  style={{ y: photoY }}
                  className="absolute inset-x-0 -top-[10%] h-[120%]"
                >
                  <Image
                    src={site.photo}
                    alt={site.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    style={{ objectPosition: site.photoPosition }}
                  />
                </motion.div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== FAKTA SINGKAT ===== */}
        <section className="px-[6vw] pt-[14vh]">
          <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-x-10 gap-y-10 border-t border-neutral-200 pt-10 md:grid-cols-4">
            {facts.map(([label, value], i) => (
              <Reveal key={label} delay={i * 0.06}>
                <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  {label}
                </p>
                <p className="text-[clamp(1rem,1.3vw,1.3rem)]">{value}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== LAYANAN ===== */}
        <section className="px-[6vw] pb-[20vh] pt-[18vh]">
          <div className="mx-auto max-w-[1500px]">
            <Reveal>
              <p className="mb-8 text-[11px] uppercase tracking-[0.25em] text-neutral-500 md:mb-12 md:text-xs">
                What I do
              </p>
            </Reveal>

            <div className="border-t border-neutral-200">
              {services.map((service, i) => (
                <Reveal key={service.title} delay={i * 0.06}>
                  <div className="group grid gap-4 border-b border-neutral-200 py-8 md:grid-cols-12 md:items-start md:gap-x-10 md:py-12">
                    <span className="text-sm text-neutral-400 md:col-span-1 md:pt-3">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-[clamp(1.75rem,3.2vw,3.5rem)] leading-none tracking-[-0.03em] transition-transform duration-500 ease-out group-hover:translate-x-3 md:col-span-6">
                      {service.title}
                    </h2>
                    <p className="max-w-[46ch] text-[clamp(1rem,1.15vw,1.15rem)] leading-relaxed text-neutral-600 md:col-span-5">
                      {service.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer curveColor="#ffffff" />
    </main>
  );
}

/* ---------- MUNCUL SAAT DI-SCROLL ---------- */
function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: rise, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
/* ---------- TITIK "SEARCHING" (. .. ... lalu ulang) ---------- */
function SearchingDots() {
  return (
    <span aria-hidden="true">
      {[0, 1, 2].map((i) => {
        const start = 0.12 + i * 0.2; // titik muncul bergantian
        return (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1, 0] }}
            transition={{
              duration: 2,
              times: [0, start, start + 0.08, 0.9, 1],
              ease: "linear",
              repeat: Infinity,
            }}
          >
            .
          </motion.span>
        );
      })}
    </span>
  );
}