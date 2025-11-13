"use client";

import React from "react";
import { motion } from "framer-motion";

const ServicesHero = () => {
  return (
    <section className="relative bg-black pt-32 pb-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-kagebs-blue text-sm font-semibold tracking-[0.2em] uppercase">
            Our Services
          </span>
        </motion.div>

        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mt-4 leading-tight max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Comprehensive Solutions for Every Business Need
        </motion.h1>

        <motion.p
          className="text-gray-400 text-lg md:text-xl mt-6 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          From safety equipment to custom uniforms, stationery to waste management -
          we provide complete supply solutions across Tanzania with reliability
          and excellence.
        </motion.p>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">5</div>
            <div className="text-gray-400 text-sm">Core Services</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">1000+</div>
            <div className="text-gray-400 text-sm">Products</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">24/7</div>
            <div className="text-gray-400 text-sm">Support</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">26</div>
            <div className="text-gray-400 text-sm">Regions</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesHero;

