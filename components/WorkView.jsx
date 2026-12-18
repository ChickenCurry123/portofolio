"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectModal from "@/components/ProjectModal";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/components/LanguageProvider";
import { useProjectDetail } from "@/components/ProjectDetail";
import { projects } from "@/data/projects";

const easing = [0.76, 0, 0.24, 1];

// Daftar filter dibuat otomatis dari `tags` di data/projects.js
const filters = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

const countFor = (filter) =>
  filter === "All"
    ? projects.length
    : projects.filter((p) => p.tags.includes(filter)).length;

// Klik pada baris atau kartu membuka panel detail project (bukan lagi langsung ke situs live).
// Situs live-nya ada sebagai tombol di dalam panel itu.
function MaybeLink({ project, children, onClick, className = "", ...props }) {
  const { openProject } = useProjectDetail();

  return (
    <button
      type="button"
      onClick={(event) => {
        onClick?.(event);
        openProject(project);
      }}
      className={`w-full cursor-pointer text-left ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default function WorkView() {
  // `covered` true selama layar tertutup panel transisi. Animasi masuk baru jalan setelah panel terbuka.
  const { covered } = usePageTransition();
  const ready = !covered;
  const { t, tOr } = useLanguage();
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState("list");
  const [modal, setModal] = useState({ active: false, index: 0 });

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.tags.includes(filter)),
    [filter]
  );

  const resetModal = () => setModal({ active: false, index: 0 });

  const changeFilter = (next) => {
    setFilter(next);
    resetModal();
  };

  const changeView = (next) => {
    setView(next);
    resetModal();
  };

  return (
    <main className="relative bg-[#1C1D20]">
      <div className="relative z-10 bg-white">
        <Navbar dark />

        {/* ===== HEADER ===== */}
        <section className="px-[6vw] pb-12 pt-[22vh] md:pb-16">
          <div className="mx-auto max-w-[1600px]">
            {/* Teks ini sementara. Ganti dengan kalimatmu sendiri. */}
            <motion.h1
              initial={{ y: 60, opacity: 0 }}
              animate={ready ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay: 0.2 }}
              className="max-w-[16ch] text-[clamp(2.5rem,5.6vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.03em] text-[#1C1D20]"
            >
              {t("portfolio.tagline")}
            </motion.h1>

            {/* ===== FILTER + VIEW TOGGLE ===== */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={ready ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center justify-between gap-6 md:mt-14"
            >
              <div className="flex flex-wrap gap-3">
                {filters.map((f) => (
                  <FilterPill
                    key={f}
                    label={
                      f === "All"
                        ? t("portfolio.filters.all")
                        : tOr(`portfolio.filters.${f.toLowerCase()}`, f)
                    }
                    count={countFor(f)}
                    active={filter === f}
                    onClick={() => changeFilter(f)}
                  />
                ))}
              </div>

              <div className="hidden gap-3 md:flex">
                <ViewButton
                  label={t("portfolio.listView")}
                  active={view === "list"}
                  onClick={() => changeView("list")}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M2 4h14M2 9h14M2 14h14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </ViewButton>
                <ViewButton
                  label={t("portfolio.gridView")}
                  active={view === "grid"}
                  onClick={() => changeView("grid")}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="2" y="2" width="5.5" height="5.5" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="10.5" y="2" width="5.5" height="5.5" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="2" y="10.5" width="5.5" height="5.5" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="10.5" y="10.5" width="5.5" height="5.5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </ViewButton>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===== PROJECTS ===== */}
        <section className="px-[6vw] pb-32 md:pb-44">
          <div className="mx-auto max-w-[1600px]">
            {view === "list" ? (
              <>
                {/* Mobile: kartu bergambar */}
                <div className="space-y-12 md:hidden">
                  {visible.map((project, i) => (
                    <ProjectCard key={project.slug} project={project} index={i} />
                  ))}
                </div>

                {/* Desktop: tabel dengan preview di kursor */}
              <div
                key={`list-${filter}`}
                onMouseLeave={resetModal}
                className="hidden md:block"
              >
                {/* Kepala tabel */}
                <div className="hidden grid-cols-[1.6fr_1fr_1.2fr_80px] pb-4 text-[11px] uppercase tracking-[0.2em] text-neutral-400 md:grid">
                  <span>{t("portfolio.tableHeaders.client")}</span>
                  <span>{t("portfolio.tableHeaders.location")}</span>
                  <span>{t("portfolio.tableHeaders.services")}</span>
                  <span className="text-right">{t("portfolio.tableHeaders.year")}</span>
                </div>

                <div className="border-t border-neutral-200">
                  {visible.map((project, i) => {
                    const dimmed = modal.active && modal.index !== i;

                    return (
                      <motion.div
                        key={project.slug}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.6, delay: i * 0.05, ease: easing }}
                      >
                        <MaybeLink
                          project={project}
                          onMouseEnter={() => setModal({ active: true, index: i })}
                          onClick={resetModal}
                          className={`group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-neutral-200 py-6 transition-opacity duration-500 md:grid-cols-[1.6fr_1fr_1.2fr_80px] md:py-8 ${
                            dimmed ? "opacity-30" : "opacity-100"
                          }`}
                        >
                          <h3 className="order-1 text-[8vw] leading-none tracking-[-0.03em] text-[#1C1D20] transition-transform duration-500 ease-out md:order-none md:text-[2.4vw] md:group-hover:translate-x-4">
                            {project.title}
                          </h3>
                          <span className="hidden text-[15px] text-neutral-600 md:block">
                            {project.location}
                          </span>
                          <span className="order-3 col-span-2 text-sm text-neutral-600 md:order-none md:col-span-1 md:text-[15px]">
                            {tOr(`projectServices.${project.services}`, project.services)}
                          </span>
                          <span className="order-2 text-sm text-neutral-600 md:order-none md:text-right md:text-[15px]">
                            {project.year}
                          </span>
                        </MaybeLink>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
              </>
            ) : (
              <div
                key={`grid-${filter}`}
                className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-20"
              >
                {visible.map((project, i) => (
                  <ProjectCard key={project.slug} project={project} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Preview yang mengikuti kursor (hanya tampilan daftar, desktop) */}
      {view === "list" && (
        <ProjectModal
          projects={visible}
          active={modal.active}
          index={modal.index}
        />
      )}

      <Footer curveColor="#ffffff" />
    </main>
  );
}

/* ---------- KARTU PROJECT (tampilan grid + daftar di mobile) ---------- */
function ProjectCard({ project, index = 0 }) {
  const { tOr } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: easing }}
    >
      <MaybeLink project={project} className="group block">
        <div
          className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden"
          style={{ backgroundColor: project.color }}
        >
          <div className="relative h-[70%] w-[80%] overflow-hidden shadow-xl transition-transform duration-700 ease-out group-hover:scale-105">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <h3 className="mt-5 text-[clamp(1.5rem,7vw,2.25rem)] leading-tight tracking-[-0.02em] text-[#1C1D20] md:text-3xl">
          {project.title}
        </h3>

        <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-4 text-sm text-neutral-600">
          <span>{tOr(`projectServices.${project.services}`, project.services)}</span>
          <span>{project.year}</span>
        </div>
      </MaybeLink>
    </motion.div>
  );
}

/* ---------- FILTER PILL ---------- */
function FilterPill({ label, count, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="group relative overflow-hidden rounded-full border border-neutral-200 px-6 py-3 text-[15px] md:px-7 md:py-4"
    >
      {/* Latar gelap yang meluncur ke pil aktif */}
      {active && (
        <motion.span
          layoutId="filter-active"
          transition={{ duration: 0.5, ease: easing }}
          className="absolute inset-0 rounded-full bg-[#1C1D20]"
        />
      )}

      {/* Latar biru yang naik saat di-hover (pil tidak aktif) */}
      {!active && (
        <span className="absolute inset-0 translate-y-full rounded-full bg-[#455CE9] transition-transform duration-500 ease-out group-hover:translate-y-0" />
      )}

      <span
        className={`relative z-10 transition-colors duration-300 ${
          active ? "text-white" : "text-[#1C1D20] group-hover:text-white"
        }`}
      >
        {label}
        <sup className="ml-0.5 text-[10px]">{count}</sup>
      </span>
    </button>
  );
}

/* ---------- VIEW TOGGLE BUTTON ---------- */
function ViewButton({ children, label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-300 md:h-14 md:w-14 ${
        active
          ? "border-[#1C1D20] bg-[#1C1D20] text-white"
          : "border-neutral-200 bg-white text-[#1C1D20] hover:border-neutral-400"
      }`}
    >
      {children}
    </button>
  );
}