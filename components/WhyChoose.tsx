"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WhyChoose = () => {
  const [activeItem, setActiveItem] = useState(2);

  const reasons = [
    {
      id: 0,
      title: "Nationwide delivery coverage",
      description: "Fast, reliable delivery to all 26 regions of Tanzania",
    },
    {
      id: 1,
      title: "International quality standards",
      description:
        "Premium products that meet global safety and quality benchmarks",
    },
    {
      id: 2,
      title: "Custom solutions & expert consultation",
      description:
        "Tailored services from design to delivery with professional guidance",
    },
    {
      id: 3,
      title: "Competitive pricing & bulk discounts",
      description: "Best value with flexible payment terms for all order sizes",
    },
    {
      id: 4,
      title: "24/7 customer support",
      description: "Always available for emergencies and consultation",
    },
  ];

  return (
    <section className="relative bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Image */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/depot-worker-checking-logistics-packs-shelves-verifying-order-shipment-retail-store-female-manger-employee-looking-products-boxes-quality-control-handheld-shot.jpg"
                alt="KAGEBS Quality Control"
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
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-1">
                  500+
                </div>
                <div className="text-sm md:text-base font-semibold text-white/90">
                  Satisfied Clients
                </div>
              </div>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-kagebs-burgundy to-kagebs-burgundy-light rounded-3xl -z-10 hidden lg:block" />
          </motion.div>

          {/* Right Content */}
          <div className="space-y-12 order-1 lg:order-2">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-16 h-16 relative"
            >
              <Image
                src="/logos/kagebslogo.png"
                alt="KAGEBS Logo"
                fill
                className="object-contain"
              />
            </motion.div>

            {/* Heading */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Building success, one solution at a time
            </motion.h2>

            {/* Reasons List */}
            <div className="space-y-0">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onMouseEnter={() => setActiveItem(reason.id)}
                  className={`group cursor-pointer border-b border-gray-800 py-6 transition-all duration-300 ${
                    activeItem === reason.id ? "border-kagebs-blue" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3
                        className={`text-xl md:text-2xl font-semibold transition-colors duration-300 ${
                          activeItem === reason.id
                            ? "text-white"
                            : "text-gray-500 group-hover:text-white"
                        }`}
                      >
                        {reason.title}
                      </h3>
                      {activeItem === reason.id && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-gray-400 mt-2 text-sm md:text-base"
                        >
                          {reason.description}
                        </motion.p>
                      )}
                    </div>
                    <ArrowRight
                      className={`w-6 h-6 ml-4 transition-all duration-300 ${
                        activeItem === reason.id
                          ? "text-kagebs-blue translate-x-2"
                          : "text-gray-600 group-hover:text-gray-400 group-hover:translate-x-1"
                      }`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
