"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useInView,
  useAnimationControls,
} from "framer-motion";

import { useRef, useState, useEffect } from "react";
import { TransitionLink } from "@/components/PageTransition";

export default function About() {
  const container = useRef(null);

  const phrase =
    "Helping brands to stand out in the digital age. Together we will set the new status quo. No nonsense, always on the cutting edge.";

  const words = phrase.split(" ");

  // ==========================================
  // SECTION DETECTION
  // ==========================================

  const isInView = useInView(container, {
    amount: 0.25,
  });

  const textControls = useAnimationControls();

  // ==========================================
  // TEXT REVEAL
  // ==========================================

  useEffect(() => {
    if (isInView) {
      textControls.start("visible");
    } else {
      textControls.start("hidden");
    }
  }, [isInView, textControls]);

  // ==========================================
  // SCROLL PROGRESS
  // ==========================================

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  // ==========================================
  // MAIN CONTENT PARALLAX
  // ==========================================

  const rawTextY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [70, 0, -70]
  );

  const yText = useSpring(rawTextY, {
    stiffness: 80,
    damping: 22,
    mass: 0.8,
  });

  // ==========================================
  // BACKGROUND ABOUT
  // ==========================================

  const rawBackgroundY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [80, 0, -80]
  );

  const backgroundY = useSpring(rawBackgroundY, {
    stiffness: 60,
    damping: 20,
  });

  // ==========================================
  // BUTTON PARALLAX
  // ==========================================

  const rawButtonY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [120, 0, -120]
  );

  const yBola = useSpring(rawButtonY, {
    stiffness: 70,
    damping: 20,
    mass: 0.8,
  });

  // ==========================================
  // LINE
  // ==========================================

  const scaleLine = useTransform(
    scrollYProgress,
    [0.1, 0.4],
    [0, 1]
  );

  // ==========================================
  // MAGNET BUTTON
  // ==========================================

  const buttonRef = useRef(null);

  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const quickX = useSpring(mouseX, {
    stiffness: 150,
    damping: 15,
  });

  const quickY = useSpring(mouseY, {
    stiffness: 150,
    damping: 15,
  });

  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;

    const {
      left,
      top,
      width,
      height,
    } = buttonRef.current.getBoundingClientRect();

    mouseX.set(
      (e.clientX - (left + width / 2)) * 0.35
    );

    mouseY.set(
      (e.clientY - (top + height / 2)) * 0.35
    );
  };

  return (
    <section
      id="about"
      ref={container}
      className="
        relative
        w-full
        bg-white
        text-black
        px-[6vw]
        pt-32
        pb-16
        md:pt-60
        overflow-hidden
      "
    >

      {/* ==========================================
          BACKGROUND ABOUT
      ========================================== */}

      <motion.div
        style={{ y: backgroundY }}
        className="
          pointer-events-none
          absolute
          inset-0
          flex
          items-center
          justify-center
        "
      >
        <span
          className="
            text-[22vw]
            font-semibold
            uppercase
            text-black/[0.025]
            blur-[1px]
            select-none
            whitespace-nowrap
          "
        >
          About
        </span>
      </motion.div>


      {/* ==========================================
          CONTENT
      ========================================== */}

      <div className="max-w-[1100px] mx-auto relative z-10">

        <motion.div style={{ y: yText }}>


          {/* ======================================
              BIG ABOUT TEXT
          ====================================== */}

          <div
            className="
              flex
              flex-wrap
              gap-x-[0.3em]
              gap-y-[0.2em]
              mb-12
              w-full
              cursor-default
            "
          >

            {words.map((word, i) => (

              <span
                key={i}
                className="
                  inline-block
                  overflow-hidden
                  py-[0.08em]
                "
              >

                <motion.span
                  initial="hidden"
                  animate={textControls}
                  variants={{
                    hidden: {
                      y: "110%",
                    },

                    visible: {
                      y: "0%",
                      transition: {
                        duration: 0.9,
                        delay: i * 0.025,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="
                    block
                    text-[clamp(1.5rem,2.8vw,2.5rem)]
                    leading-[1.1]
                    font-medium
                    will-change-transform
                  "
                >
                  {word}
                </motion.span>

              </span>

            ))}

          </div>


          {/* ======================================
              LINE
          ====================================== */}

          <div
            className="
              relative
              w-full
              h-px
              bg-neutral-200
              mb-10
            "
          >

            <motion.div
              style={{
                scaleX: scaleLine,
                transformOrigin: "left",
              }}
              className="
                absolute
                inset-0
                bg-neutral-800
                will-change-transform
              "
            />

          </div>


          {/* ======================================
              BOTTOM CONTENT
          ====================================== */}

          <div
            className="
              flex
              flex-col
              md:flex-row
              justify-between
              gap-16
            "
          >

            {/* ====================================
                LEFT CONTENT
            ==================================== */}

            <div className="space-y-10">

              {/* PARAGRAPH */}

              <p
                className="
                  max-w-md
                  text-[18px]
                  leading-[1.6]
                  text-neutral-600
                  italic
                "
              >
                The combination of my passion for design,
                code & interaction positions me in a unique
                place in the web design world.
              </p>


              {/* ==================================
                  INFO
              ================================== */}

              <div
                className="
                  grid
                  grid-cols-2
                  gap-x-12
                  gap-y-8
                  text-[13px]
                "
              >

                {[
                  ["Location", "Jakarta, ID"],
                  ["Focus", "Fullstack Development & DevOps Engineering "],
                  ["Status", "Available"],
                  ["Exp.", "2+ Years"],
                ].map(([label, value]) => (

                  <div
                    key={label}
                    className="group w-fit"
                  >

                    <p
                      className="
                        uppercase
                        tracking-widest
                        text-neutral-400
                        mb-1
                      "
                    >
                      {label}
                    </p>

                    <p className="font-medium text-black">
                      {value}
                    </p>

                  </div>

                ))}

              </div>

            </div>


            {/* ====================================
                MAGNET BUTTON
            ==================================== */}

            <motion.div
              style={{ y: yBola }}
              className="mt-0 self-end md:mt-32 md:self-auto"
            >

              <TransitionLink
                href="/about"
                label="About"
                className="block w-fit"
              >
              <motion.div
                ref={buttonRef}
                style={{
                  x: quickX,
                  y: quickY,
                }}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => {
                  setIsHovered(false);
                  mouseX.set(0);
                  mouseY.set(0);
                }}
                className="
                  relative
                  flex
                  h-32
                  w-32
                  md:h-52
                  md:w-52
                  items-center
                  justify-center
                  rounded-full
                  bg-[#1C1D20]
                  overflow-hidden
                  shadow-xl
                  cursor-pointer
                  will-change-transform
                "
              >

                {/* HOVER BACKGROUND */}

                <motion.div
                  animate={{
                    y: isHovered ? "0%" : "100%",
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className="
                    absolute
                    inset-0
                    bg-[#455CE9]
                  "
                />

                <span
                  className="
                    relative
                    z-10
                    text-white
                    text-[18px]
                  "
                >
                  About me
                </span>

              </motion.div>
              </TransitionLink>

            </motion.div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}