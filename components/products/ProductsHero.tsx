"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const ProductsHero = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const heroImages = [
    "/worker-uniform-with-hard-hat-protective-glasses.jpg",
    "/school-stationery-isolated-white-background.jpg",
    "/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg",
    "/back-school-concept-with-various-supplies.jpg",
  ];

  return (
    <section className="relative bg-black pt-32 pb-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Grid of Images */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-4 h-full">
          {heroImages.map((img, index) => (
            <div key={index} className="relative">
              <Image
                src={img}
                alt=""
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-kagebs-blue text-sm font-semibold tracking-[0.2em] uppercase">
              Our Products
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Explore Our Complete Product Range
          </motion.h1>

          <motion.p
            className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Over 1,000 quality products across all categories. Find exactly what
            your business needs.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search products... (e.g., safety boots, notebooks)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-14 bg-gray-900 border-2 border-gray-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-kagebs-blue transition-colors"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">1000+</div>
              <div className="text-gray-400 text-sm">Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-gray-400 text-sm">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">100+</div>
              <div className="text-gray-400 text-sm">Brands</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-gray-400 text-sm">Ordering</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductsHero;

