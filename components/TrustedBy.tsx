"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const TrustedBy = () => {
  const [isPaused, setIsPaused] = useState(false);

  // Create array of logos - alternating between the two logo styles
  const logos = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    src:
      i % 2 === 0 ? "/logos/kagebslogo.png" : "/logos/kagebslogo-black (1).png",
    alt: `KAGEBS Logo ${i + 1}`,
  }));

  return (
    <section className="relative bg-black py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gray-500 text-sm font-semibold tracking-[0.2em] uppercase">
            Trusted By Leading Organizations
          </span>
        </motion.div>

        {/* Scrolling Logos Container */}
        <div
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient Overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          {/* Scrolling Logos */}
          <motion.div
            className="flex gap-16"
            animate={{
              x: isPaused ? undefined : [0, -2400],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 90,
                ease: "linear",
              },
            }}
          >
            {logos.map((logo, index) => (
              <div
                key={`${logo.id}-${index}`}
                className="flex-shrink-0 flex items-center justify-center h-16 w-48 group"
              >
                <div className="relative w-32 h-12">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    className="object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                    priority={index < 10}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
