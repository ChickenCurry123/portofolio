"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { useScrollLock } from "./SmoothScroll";
import Magnetic from "./Magnetic";
import { credits } from "@/data/projectCredits";

/*
  PANEL DETAIL PROJECT
  --------------------
  Dipanggil dari mana saja lewat:
      const { openProject } = useProjectDetail();
      openProject(project);          // `project` = satu item dari data/projects.js

  Bentuknya sengaja TIDAK memenuhi layar: panel punya jarak di tepi, dan halaman di
  belakangnya tampak buram. Di layar kecil panel naik dari bawah seperti lembar (sheet).

  Cara menutup: tombol X, klik area buram di sekelilingnya, atau tombol Esc.
  Isi teks (ringkasan, poin-poin) ada di kamus bahasa: bagian "projects.<slug>".
  Nama developer/designer ada di data/projectCredits.js.
*/

const easing = [0.76, 0, 0.24, 1];

const ProjectDetailContext = createContext({ openProject: () => {} });

export const useProjectDetail = () => useContext(ProjectDetailContext);

export function ProjectDetailProvider({ children }) {
  const pathname = usePathname();

  // Disimpan bersama halaman tempat panel dibuka. Kalau halaman berganti,
  // panel otomatis dianggap tertutup tanpa perlu efek tambahan.
  const [opened, setOpened] = useState(null);

  const openProject = useCallback(
    (project) => setOpened({ project, path: pathname }),
    [pathname]
  );
  const close = useCallback(() => setOpened(null), []);

  const active = opened && opened.path === pathname ? opened.project : null;

  const value = useMemo(() => ({ openProject }), [openProject]);

  return (
    <ProjectDetailContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {active && (
          <ProjectSheet key={active.slug} project={active} onClose={close} />
        )}
      </AnimatePresence>
    </ProjectDetailContext.Provider>
  );
}

function ProjectSheet({ project, onClose }) {
  const { t, tOr, tRaw } = useLanguage();
  const closeRef = useRef(null);

  // Halaman di belakang tidak ikut ter-scroll selama panel terbuka
  useScrollLock(true);

  // Fokus ke tombol tutup, Esc menutup, dan fokus dikembalikan ke tombol asal saat ditutup
  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  const people = credits[project.slug] ?? credits.default;
  const overview = tOr(`projects.${project.slug}.overview`, project.description ?? "");
  const rawHighlights = tRaw(`projects.${project.slug}.highlights`);
  const highlights = Array.isArray(rawHighlights) ? rawHighlights : [];
  const services = tOr(`projectServices.${project.services}`, project.services);

  const meta = [
    [t("projectDetail.services"), services],
    [t("projectDetail.year"), project.year],
    [t("projectDetail.location"), project.location],
  ];

  return (
    <div className="fixed inset-0 z-[10001]">
      {/* Latar: gelap tipis + buram, jadi halaman di belakang masih terlihat samar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "linear" }}
        onClick={onClose}
        className="absolute inset-0 bg-[#1C1D20]/40 backdrop-blur-md"
      />

      {/* Panel: tidak penuh layar. Desktop punya jarak di keempat sisi,
          layar kecil naik dari bawah dengan jarak di atas. */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={t("projectDetail.dialogLabel", { title: project.title })}
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.8, ease: easing }}
        className="absolute inset-x-0 bottom-0 top-10 overflow-hidden rounded-t-3xl bg-white text-[#1C1D20] shadow-2xl md:inset-x-[5vw] md:bottom-[4vh] md:top-[4vh] md:rounded-3xl"
      >
        {/* Tombol tutup */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t("projectDetail.close")}
          className="absolute right-4 top-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[#1C1D20] text-white transition-colors duration-300 hover:bg-[#455CE9] md:right-6 md:top-6 md:h-14 md:w-14"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path
              d="M3 3L15 15M15 3L3 15"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Isi yang bisa di-scroll. `data-lenis-prevent` = scroll halus Lenis tidak ikut campur di sini. */}
        <div
          data-lenis-prevent
          className="h-full overflow-y-auto overscroll-contain px-5 pb-16 pt-6 md:px-14 md:pb-24 md:pt-12"
        >
          <p className="pr-16 text-[11px] uppercase tracking-[0.25em] text-neutral-500 md:text-xs">
            {t("projectDetail.label")}
          </p>

          <h2 className="mt-5 pr-14 text-[clamp(2.5rem,7vw,7rem)] font-normal leading-[0.95] tracking-[-0.04em] md:mt-8">
            {project.title}
          </h2>

          {/* Info singkat. Lingkaran "Visit live site" menimpa garis di atasnya. */}
          <div className="relative mt-12 md:mt-14">
            <div className="absolute right-0 top-0 z-10 -translate-y-1/2 md:right-[4%]">
              {project.url ? (
                <Magnetic strength={0.3}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[clamp(5.5rem,9vw,9rem)] w-[clamp(5.5rem,9vw,9rem)] items-center justify-center rounded-full bg-[#455CE9] px-3 text-center text-[clamp(0.85rem,1.1vw,1.1rem)] leading-tight text-white transition-transform duration-500 ease-out hover:scale-105"
                  >
                    {t("projectDetail.visit")}
                  </a>
                </Magnetic>
              ) : (
                <div className="flex h-[clamp(5.5rem,9vw,9rem)] w-[clamp(5.5rem,9vw,9rem)] items-center justify-center rounded-full bg-neutral-100 px-3 text-center text-[clamp(0.8rem,1vw,1rem)] leading-tight text-neutral-500">
                  {t("projectDetail.unavailableShort")}
                </div>
              )}
            </div>

            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-neutral-200 pt-6 md:grid-cols-3">
              {meta.map(([label, value]) => (
                <div key={label}>
                  <dt className="mb-2 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                    {label}
                  </dt>
                  <dd className="text-[clamp(1rem,1.3vw,1.25rem)]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Gambar */}
          <div
            className="relative mt-10 flex aspect-[16/10] w-full items-center justify-center overflow-hidden md:mt-14"
            style={{ backgroundColor: project.color }}
          >
            <div className="relative h-[82%] w-[82%] overflow-hidden shadow-2xl">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 90vw, 60vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Penjelasan + poin penting */}
          <div className="mt-12 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-x-10">
            <section className="md:col-span-7">
              <h3 className="mb-6 text-[11px] uppercase tracking-[0.25em] text-neutral-500 md:text-xs">
                {t("projectDetail.overview")}
              </h3>
              <p className="text-[clamp(1.2rem,2vw,1.9rem)] leading-[1.35] tracking-[-0.01em]">
                {overview}
              </p>
            </section>

            {highlights.length > 0 && (
              <section className="md:col-span-5">
                <h3 className="mb-6 text-[11px] uppercase tracking-[0.25em] text-neutral-500 md:text-xs">
                  {t("projectDetail.highlights")}
                </h3>
                <ol className="border-t border-neutral-200">
                  {highlights.map((item, index) => (
                    <li
                      key={item}
                      className="grid grid-cols-[2.5rem_1fr] gap-x-2 border-b border-neutral-200 py-4 text-[clamp(1rem,1.15vw,1.15rem)] leading-snug"
                    >
                      <span className="pt-0.5 text-sm text-neutral-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          {/* Developer & Designer */}
          <div className="mt-12 grid grid-cols-2 gap-x-8 border-t border-neutral-200 pt-8 md:mt-20">
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                {t("projectDetail.developer")}
              </p>
              <p className="text-[clamp(1.1rem,1.6vw,1.5rem)]">{people.developer}</p>
            </div>
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                {t("projectDetail.designer")}
              </p>
              <p className="text-[clamp(1.1rem,1.6vw,1.5rem)]">{people.designer}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}