"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ProductCategoryHeroProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  stats: Array<{ label: string; value: string }>;
}

const ProductCategoryHero: React.FC<ProductCategoryHeroProps> = ({
  title,
  subtitle,
  description,
  image,
  stats,
}) => {
  return (
    <section className="relative bg-black pt-32 pb-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-kagebs-blue text-sm font-semibold tracking-[0.2em] uppercase">
                {title}
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {subtitle}
            </motion.h1>

            <motion.p
              className="text-gray-400 text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {description}
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="border-l-4 border-kagebs-blue pl-4">
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <a
                href={`mailto:info@kagebs.co.tz?subject=Quote Request: ${title}&body=Hello KAGEBS,%0D%0A%0D%0AI would like to request a quote for ${title}.%0D%0A%0D%0APlease provide pricing, availability, and bulk discount information.%0D%0A%0D%0AThank you.`}
                className="bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105"
              >
                Request Quote
              </a>
              <button className="border-2 border-gray-700 hover:border-kagebs-blue text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300">
                Download Catalog
              </button>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-kagebs-blue/20 to-transparent" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light p-6 rounded-2xl shadow-2xl">
              <div className="text-white">
                <div className="text-sm font-semibold mb-1">Certified Quality</div>
                <div className="text-2xl font-bold">ISO 9001</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategoryHero;

