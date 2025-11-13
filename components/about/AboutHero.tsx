"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutHero = () => {
  return (
    <section className="relative bg-black pt-32 pb-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-kagebs-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-kagebs-burgundy/10 rounded-full blur-3xl" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-kagebs-blue text-sm font-semibold tracking-[0.2em] uppercase">
                About KAGEBS
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Building Tanzania&apos;s Future, One Safe Workplace at a Time
            </motion.h1>

            <motion.p
              className="text-gray-400 text-lg md:text-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Since 2022, we&apos;ve been revolutionizing supply solutions
              across Tanzania with a commitment to safety, quality, and
              reliability.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-800"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  500+
                </div>
                <div className="text-gray-400 text-sm">Satisfied Clients</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  3+
                </div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  26
                </div>
                <div className="text-gray-400 text-sm">Regions Covered</div>
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden">
              <Image
                src="/portrait-happy-young-african-man-worker-standing-warehouse-storage-facility.jpg"
                alt="KAGEBS Team Member"
                fill
                className="object-cover"
                priority
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light rounded-2xl p-6 shadow-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-1">98%</div>
                <div className="text-sm font-semibold text-white/90">
                  Client Satisfaction
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
