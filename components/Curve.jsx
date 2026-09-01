"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Curve() {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        // Set lebar awal dan handle resize layar
        const handleResize = () => setWidth(window.innerWidth);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Jangan render SVG kalau lebar belum dapat (biar tidak lompat)
    if (width === 0) return null;

    // Animasi path SVG
    const curveVariants = {
        initial: {
            // M0 300 = Titik kiri
            // Q tengah 600 = Lengkungan ditarik jauh ke bawah (300px ke bawah)
            // L lebar 300 = Titik kanan
            d: `M0 300 Q${width / 2} 600 ${width} 300 L${width} 0 L0 0 Z`
        },
        enter: {
            // Q tengah 300 = Titik tengah lurus dengan titik kiri/kanan
            d: `M0 300 Q${width / 2} 300 ${width} 300 L${width} 0 L0 0 Z`,
            transition: { 
                duration: 1, 
                ease: [0.76, 0, 0.24, 1],
                delay: 0.2 
            }
        }
    };

    return (
        <div className="absolute top-0 left-0 w-full pointer-events-none z-[99]">
            <svg 
                className="w-full h-[600px] overflow-visible"
                style={{ transform: "translateY(-300px)" }} 
            >
                <motion.path
                    variants={curveVariants}
                    initial="initial"
                    animate="enter"
                    fill="white"
                />
            </svg>
        </div>
    );
}