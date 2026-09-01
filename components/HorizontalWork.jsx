"use client";

import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import ProjectSlide from "./ProjectSlide";

const projects = [
  { id: "01", title: "FABRIC™", category: "Brand Identity", src: "/project1.png" },
  { id: "02", title: "AANSTEKELIJK", category: "Interaction", src: "/project2.png" },
  { id: "03", title: "BASE CREATE", category: "Web Design", src: "/project3.png" },
  { id: "04", title: "AVRO", category: "Development", src: "/project4.png" },
];

export default function HorizontalWork() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  const curvePath = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [
      "M0 0 Q50 0 100 0 V100 H0 Z",
      "M0 0 Q50 150 100 0 V100 H0 Z",
      "M0 0 Q50 150 100 0 V100 H0 Z",
      "M0 0 Q50 0 100 0 V100 H0 Z"
    ]
  );

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-[#0f0f0f]">
      {/* CURVED MASK TOP */}
      <div className="sticky top-0 z-50 w-full h-[150px] pointer-events-none">
        <svg className="w-full h-full fill-[#f1f1f1]">
          <motion.path d={curvePath} /> 
        </svg>
      </div>

      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex">
          {projects.map((project, index) => (
            <ProjectSlide 
              key={index} 
              project={project} 
              index={index} 
              progress={scrollYProgress} 
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}