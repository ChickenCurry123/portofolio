"use client";
import { useRef } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import Image from "next/image";
import { site } from "@/data/site";
import { useLanguage } from "./LanguageProvider";

// Satu sumber untuk email: teks yang tampil dan link mailto selalu sama.
// Ganti dengan alamat yang kamu mau dipakai.
const EMAIL = site.email;

// Warna default lengkungan = latar section tepat di atas footer.
// Di beranda itu WorkGallery (#f1f1f1). Halaman lain bisa mengirim
// prop `curveColor`, misalnya <Footer curveColor="#ffffff" />.
const COLOR_ABOVE = "#f1f1f1";

function Magnetic({ children, className }) {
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
    <motion.div
      style={{ x, y }}
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Footer({ curveColor = COLOR_ABOVE }) {
  const { t } = useLanguage();
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end end"],
  });

  // Kedalaman lengkungan: 100 (paling melengkung) turun ke 0 (lurus) saat di-scroll
  const rawDepth = useTransform(scrollYProgress, [0, 1], [100, 0]);

  const depth = useSpring(rawDepth, {
    stiffness: 100,
    damping: 30,
  });

  // Bentuk terang (warna section di atas) yang tepi bawahnya MENGGEMBUNG KE BAWAH.
  // Ujung kiri/kanan di y=0, titik kontrol di y = depth * 2,
  // sehingga bagian tengah kurva turun sedalam `depth` px.
  const pathD = useTransform(
    depth,
    (d) => `M0 0 L100 0 Q50 ${d * 2} 0 0 Z`
  );

  const y = useTransform(scrollYProgress, [0, 1], [-300, 0]);

  // Catatan: `isolate` di <footer> mengurung z-index di dalam footer (lengkungan z-30,
  // konten z-20), supaya tidak menimpa menu hamburger dan lapisan gelapnya.
  return (
    <footer
      id="contact"
      ref={container}
      className="relative isolate overflow-hidden bg-[#1C1D20] text-white"
    >
      {/* LENGKUNGAN DI BAGIAN ATAS FOOTER (di atas konten, supaya konten "keluar" dari baliknya) */}
      <div className="pointer-events-none absolute left-0 top-0 z-30 h-[100px] w-full">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <motion.path fill={curveColor} d={pathD} />
        </svg>
      </div>

      {/* KONTEN UTAMA FOOTER */}
      <motion.div
        style={{ y }}
        className="max-w-[1400px] mx-auto px-5 py-16 md:px-[6vw] md:py-24 min-h-svh md:min-h-screen flex flex-col justify-between relative z-20"
      >
        <div className="pt-10 md:pt-20">
          <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-12">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-neutral-700 bg-[#9ea3a3] md:h-20 md:w-20">
              <Image
                src={site.avatar}
                alt={site.name}
                fill
                sizes="80px"
                className="object-cover"
                style={{ objectPosition: site.avatarPosition }}
              />
            </div>
            <h2 className="text-[clamp(2.25rem,10vw,8rem)] leading-[0.9] font-light">
              {t("sections.letsWorkTogether")
                .split("\n")
                .map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
            </h2>
          </div>

          <div className="h-px w-full bg-neutral-800 mb-8 md:mb-12" />

          <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:gap-4">
            <Magnetic className="w-full md:w-auto">
              <a
                href={`mailto:${EMAIL}`}
                className="group relative overflow-hidden px-6 py-4 text-center text-base md:px-10 md:py-6 md:text-lg border border-neutral-700 rounded-full block transition-all duration-500"
              >
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                  {EMAIL}
                </span>
                <div className="absolute inset-0 bg-[#455CE9] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </a>
            </Magnetic>
            <Magnetic className="w-full md:w-auto">
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden px-6 py-4 text-center text-base md:px-10 md:py-6 md:text-lg border border-neutral-700 rounded-full block transition-all duration-500"
              >
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                  {site.phone}
                </span>
                <div className="absolute inset-0 bg-[#455CE9] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 text-sm text-neutral-500 uppercase tracking-widest pt-12 md:pt-20">
          <div className="flex gap-10">
            {site.socials.map((social) => (
              <Magnetic key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {social.label}
                </a>
              </Magnetic>
            ))}
          </div>
          <div className="md:text-right">
            <p className="opacity-40 mb-1">{t("footer.edition")}</p>
            <p className="text-white font-medium uppercase">
              Raihan Ramadhan
            </p>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}