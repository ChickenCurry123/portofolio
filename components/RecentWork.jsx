"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TransitionLink as Link } from "./PageTransition";
import Magnetic from "./Magnetic";
import ProjectModal from "./ProjectModal";
import { projects as allProjects } from "@/data/projects";

const easing = [0.76, 0, 0.24, 1];

// Project yang tampil di beranda, sesuai urutan di sini.
// Isi dengan `slug` dari data/projects.js. Mau ganti? Tinggal ubah daftar ini.
const featuredSlugs = [
  "duta-semesta",
  "agung-toyota-riau",
  "kelas-menulis",
  "metanoia-journal",
];

const featured = featuredSlugs
  .map((slug) => allProjects.find((project) => project.slug === slug))
  .filter(Boolean);

// Prioritas link: `href` (halaman detail di portofolio ini) -> `url` (situs live,
// dibuka di tab baru) -> kalau dua-duanya kosong, baris tidak bisa diklik.
function ProjectLink({ project, children, ...props }) {
  if (project.href) {
    return (
      <Link href={project.href} {...props}>
        {children}
      </Link>
    );
  }
  if (project.url) {
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  return <div {...props}>{children}</div>;
}

export default function RecentWork() {
  const [modal, setModal] = useState({ active: false, index: 0 });

  const activate = (index) => setModal({ active: true, index });
  const deactivate = () => setModal((m) => ({ ...m, active: false }));

  return (
    <section
      id="selected-work"
      className="relative w-full bg-white px-[6vw] pb-28 pt-20 text-[#1C1D20] md:pb-40 md:pt-28"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* LABEL */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: easing }}
          className="mb-8 text-[11px] uppercase tracking-[0.25em] text-neutral-500 md:mb-12 md:text-xs"
        >
          Recent work
        </motion.p>

        {/* PROJECT LIST */}
        <div onMouseLeave={deactivate} className="border-t border-neutral-300">
          {featured.map((project, index) => {
            const active = modal.active && modal.index === index;
            const dimmed = modal.active && modal.index !== index;

            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.06,
                  ease: easing,
                }}
                className="border-b border-neutral-300"
              >
                <ProjectLink
                  project={project}
                  onMouseEnter={() => activate(index)}
                  onFocus={() => activate(index)}
                  onBlur={deactivate}
                  className="flex flex-col gap-2 py-8 outline-none md:flex-row md:items-center md:justify-between md:gap-6 md:py-12"
                >
                  <motion.h3
                    animate={{
                      x: active ? 16 : 0,
                      opacity: dimmed ? 0.3 : 1,
                    }}
                    transition={{ duration: 0.5, ease: easing }}
                    className="text-[9vw] font-normal leading-none tracking-[-0.04em] md:text-[4.5vw]"
                  >
                    {project.title}
                  </motion.h3>

                  <motion.span
                    animate={{
                      x: active ? -16 : 0,
                      opacity: dimmed ? 0.3 : 1,
                    }}
                    transition={{ duration: 0.5, ease: easing }}
                    className="text-sm text-neutral-500 md:text-[15px]"
                  >
                    {project.services}
                  </motion.span>
                </ProjectLink>
              </motion.div>
            );
          })}
        </div>

        {/* MORE WORK */}
        <div className="mt-14 flex justify-center md:mt-20">
          <Magnetic strength={0.35}>
            <Link
              href="/work"
              label="Work"
              className="group relative block overflow-hidden rounded-full border border-neutral-300 px-12 py-6 text-base"
            >
              <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                More work
              </span>
              <span className="absolute inset-0 translate-y-full bg-[#1C1D20] transition-transform duration-500 ease-out group-hover:translate-y-0" />
            </Link>
          </Magnetic>
        </div>
      </div>

      {/* Preview yang mengikuti kursor + label "View" (desktop saja) */}
      <ProjectModal
        projects={featured}
        active={modal.active}
        index={modal.index}
      />
    </section>
  );
}