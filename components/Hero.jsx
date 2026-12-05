"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useVelocity,
  useAnimationFrame,
  useSpring,
} from "framer-motion";
import { useRef, useEffect } from "react";
import LocationPill from "@/components/LocationPill";

export default function Hero() {
  const container = useRef(null);
  const slider = useRef(null);
  const imageRef = useRef(null);

  // ==========================================
  // MARQUEE
  // ==========================================
  const x = useRef(0);
  const direction = useRef(-1);

  // ==========================================
  // PHOTO POSITION
  // ==========================================
  const imageY = useRef(96);
  const targetImageY = useRef(96);

  // ==========================================
  // SCROLL VELOCITY
  // ==========================================
  const { scrollY } = useScroll();

  const scrollVelocity = useVelocity(scrollY);

  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 1000,
    damping: 100,
  });

  // ==========================================
  // SCROLL LISTENER
  // ==========================================
  useEffect(() => {
    const unsubscribe = smoothVelocity.onChange((v) => {
      // ========================================
      // MARQUEE DIRECTION
      // ========================================
      if (v > 0) {
        direction.current = 1;
      }

      if (v < 0) {
        direction.current = -1;
      }

      // ========================================
      // PHOTO MOVEMENT
      // ========================================
      //
      // Scroll DOWN  -> foto turun
      // Scroll UP    -> foto naik
      //
      // Angka 0.025 = seberapa sensitif foto
      //
      const movement = v * 0.055;

      targetImageY.current = Math.max(
        20,
        Math.min(180, 96 + movement)
      );
    });

    return () => {
      unsubscribe();
    };
  }, [smoothVelocity]);

  // ==========================================
  // ANIMATION LOOP
  // ==========================================
  useAnimationFrame(() => {
    // ========================================
    // MARQUEE
    // ========================================
    const baseSpeed = 0.008;

    const velocityFactor =
      Math.abs(smoothVelocity.get()) * 0.00008;

    const moveBy =
      direction.current *
      (baseSpeed + velocityFactor);

    x.current += moveBy;

    if (x.current <= -50) {
      x.current = 0;
    } else if (x.current > 0) {
      x.current = -50;
    }

    if (slider.current) {
      slider.current.style.transform =
        `translateX(${x.current}%)`;
    }

    // ========================================
    // PHOTO SMOOTHING
    // ========================================
    //
    // Semakin kecil angka ini,
    // semakin lembut gerakannya.
    //
    imageY.current +=
      (targetImageY.current - imageY.current) * 0.08;

    if (imageRef.current) {
      imageRef.current.style.transform = `
        translate3d(0, ${imageY.current}px, 0)
        scale(1.08)
      `;
    }
  });

  return (
    <section
      ref={container}
      className="relative h-screen w-full bg-[#9ea3a3] overflow-hidden"
    >

      {/* ==========================================
          LOCATION
      ========================================== */}

      <div className="absolute top-[45%] left-[-65px] z-30">
        <LocationPill />
      </div>


      {/* ==========================================
          FOTO
      ========================================== */}

      <div className="absolute inset-0 flex justify-center items-end pointer-events-none">

        <div
          ref={imageRef}
          className="relative will-change-transform"
          style={{
            transform:
              "translate3d(0, 96px, 0) scale(1.08)",
          }}
        >
          <Image
            src="/herofix.png"
            alt="Raihan Ramadhan"
            width={640}
            height={10000}
            priority
            className="object-contain"
          />
        </div>

      </div>


      {/* ==========================================
          RIGHT TEXT
      ========================================== */}

      <div className="absolute top-[35%] right-[6vw] z-30">

        <motion.div
          initial={{
            opacity: 0,
            x: 20,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          className="text-white antialiased flex flex-col gap-8"
        >

          {/* ARROW */}

          <div className="opacity-100">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M7 17L17 7M17 7H7M17 7V17"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>


          {/* TITLE */}

          <div className="text-[48px] font-normal leading-[1.05] tracking-[-0.01em]">

            <div className="block space-x-2">

              <span>
                Designer
              </span>

              <span>
                &
              </span>

              <span>
                Developer
              </span>

            </div>

          </div>

        </motion.div>

      </div>


      {/* ==========================================
          RUNNING NAME
      ========================================== */}

      <div className="absolute bottom-[5vh] w-full overflow-hidden z-20">

        <div
          ref={slider}
          className="flex w-max will-change-transform"
        >

          {[...Array(8)].map((_, i) => (

            <span
              key={i}
              className="
                text-[15vw]
                font-light
                text-white
                leading-none
                whitespace-nowrap
                mr-[4vw]
              "
            >
              Raihan Ramadhan —
            </span>

          ))}

        </div>

      </div>


      {/* ==========================================
          SCROLL
      ========================================== */}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-neutral-600">
        ↓ Scroll
      </div>

    </section>
  );
}