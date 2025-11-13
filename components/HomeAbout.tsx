'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Leaf } from 'lucide-react';

const HomeAbout = () => {
  return (
    <section className="relative bg-black text-white py-20 px-6 md:px-12 lg:px-20 min-h-screen flex items-center">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#0089BF] text-sm font-semibold tracking-[0.2em] uppercase">
                About Us
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              From blueprint to reality we make it happen
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Since 2022, KAGEBS has been at the forefront of providing comprehensive 
              safety equipment, custom uniforms, and workplace solutions. We deliver 
              excellence across Tanzania with reliability, quality, and expertise you 
              can trust.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <button className="group bg-gradient-to-r from-[#0089BF] to-[#00A8E8] hover:from-[#541123] hover:to-[#6B1530] text-white font-semibold px-8 py-4 rounded-xl flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#0089BF]/30">
                Read more
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              className="grid md:grid-cols-2 gap-6 pt-8 border-t border-gray-800"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {/* On-time delivery */}
              <div className="space-y-3">
                <div className="w-16 h-16 border-2 border-white rounded-lg flex items-center justify-center transform rotate-45">
                  <Clock className="w-8 h-8 -rotate-45" />
                </div>
                <h3 className="text-xl font-semibold">On-time delivery</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Fast, reliable delivery to any part of Tanzania. Major cities receive 
                  orders within 48 hours guaranteed.
                </p>
              </div>

              {/* Sustainable practices */}
              <div className="space-y-3">
                <div className="w-16 h-16 border-2 border-white rounded-lg flex items-center justify-center">
                  <Leaf className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold">Quality assurance</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  International standards with rigorous quality control on every product 
                  we supply to ensure your complete satisfaction.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Image Section */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Image Container with Blue Border */}
            <div className="relative rounded-3xl overflow-hidden border-8 border-[#0089BF] shadow-2xl">
              <div className="aspect-[4/5] relative">
                <Image
                  src="/smiling-african-man-working-distribution-warehouse.jpg"
                  alt="KAGEBS Warehouse Operations"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Stats Card Overlay */}
              <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%] bg-gradient-to-r from-[#0089BF] to-[#00A8E8] rounded-2xl p-6 shadow-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                      500+
                    </div>
                    <div className="text-sm md:text-base font-semibold text-white/90">
                      Clients served
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                      98%
                    </div>
                    <div className="text-sm md:text-base font-semibold text-white/90">
                      Happy clients
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Blue Box */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#0089BF] to-[#00A8E8] rounded-3xl -z-10 hidden lg:block" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;

