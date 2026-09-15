"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LocationPill from "@/components/LocationPill";

export default function Hero() {
  const container = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const locationRef = useRef(null);
  const sliderRef = useRef(null);

  const xPercent = useRef(0);
  const direction = useRef(-1);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // =========================
      // INITIAL HERO ANIMATION
      // =========================

      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      tl.fromTo(
        imageRef.current,
        {
          y: 120,
          scale: 1.14,
          opacity: 0,
        },
        {
          y: 96,
          scale: 1.08,
          opacity: 1,
          duration: 1.4,
          ease: "power3.out",
        }
      );

      tl.fromTo(
        locationRef.current,
        {
          x: -40,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power4.out",
        },
        "-=0.9"
      );

      tl.fromTo(
        textRef.current,
        {
          x: 50,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
        },
        "-=0.7"
      );

      // =========================
      // HERO PARALLAX
      // =========================

      gsap.to(imageRef.current, {
        y: -40,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // =========================
      // TEXT PARALLAX
      // =========================

      gsap.to(textRef.current, {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // =========================
      // LOCATION PARALLAX
      // =========================

      gsap.to(locationRef.current, {
        y: -35,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // =========================
      // SCROLL DIRECTION
      // =========================

      ScrollTrigger.create({
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          direction.current = self.direction === 1 ? -1 : 1;
        },
      });
    }, container);

    // =========================
    // INFINITE MARQUEE
    // =========================

    const ticker = () => {
      if (!sliderRef.current) return;

      xPercent.current += 0.025 * direction.current;

      if (xPercent.current <= -50) {
        xPercent.current = 0;
      }

      if (xPercent.current >= 0) {
        xPercent.current = -50;
      }

      gsap.set(sliderRef.current, {
        xPercent: xPercent.current,
      });
    };

    gsap.ticker.add(ticker);

    return () => {
      gsap.ticker.remove(ticker);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={container}
      className="relative h-screen w-full overflow-hidden bg-[#9ea3a3]"
    >
      {/* LOCATION */}
      <div
        ref={locationRef}
        className="absolute left-[-65px] top-[45%] z-30"
      >
        <LocationPill />
      </div>

      {/* HERO IMAGE */}
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
        <Image
          ref={imageRef}
          src="/hero1.png"
          alt="Raihan Ramadhan"
          width={640}
          height={10000}
          priority
          className="object-contain translate-y-24 scale-[1.08]"
        />
      </div>

      {/* RIGHT TEXT */}
      <div
        ref={textRef}
        className="absolute right-[6vw] top-[35%] z-30"
      >
        <div className="flex flex-col gap-8 text-white antialiased">
          <div>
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

          <div className="text-[48px] font-normal leading-[1.05] tracking-[-0.01em]">
            <div className="block space-x-2">
              <span>Designer</span>
              <span>&</span>
              <span>Developer</span>
            </div>
          </div>
        </div>
      </div>

      {/* RUNNING NAME */}
      <div className="absolute bottom-[5vh] z-20 w-full overflow-hidden">
        <div
          ref={sliderRef}
          className="flex w-max will-change-transform"
        >
          {[...Array(8)].map((_, i) => (
            <span
              key={i}
              className="mr-[4vw] whitespace-nowrap text-[15vw] font-light leading-none text-white"
            >
              Raihan Ramadhan —
            </span>
          ))}
        </div>
      </div>

      {/* SCROLL */}
      <div className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-xs text-neutral-600">
        ↓ Scroll
      </div>
    </section>
  );
}