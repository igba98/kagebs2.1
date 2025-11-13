"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Award, Palette, DollarSign, Headphones, Leaf } from "lucide-react";

const WhyKAGEBS = () => {
  const reasons = [
    {
      icon: MapPin,
      title: "Nationwide Reach",
      description:
        "We deliver to all 26 regions of Tanzania - from Dar es Salaam to Mwanza, Arusha to Mtwara. Our logistics network ensures your order arrives on time, every time.",
    },
    {
      icon: Award,
      title: "Quality Guarantee",
      description:
        "Every product undergoes rigorous quality checks. We partner with certified manufacturers and comply with international safety standards.",
    },
    {
      icon: Palette,
      title: "Custom Solutions",
      description:
        "No two businesses are alike. We offer tailored solutions - whether it's branded stationery for your office or custom-designed uniforms for your entire organization.",
    },
    {
      icon: Headphones,
      title: "Expert Consultation",
      description:
        "Our team includes safety experts, designers, and logistics specialists ready to advise you on the best solutions for your specific needs.",
    },
    {
      icon: DollarSign,
      title: "Competitive Pricing",
      description:
        "Direct partnerships with manufacturers mean better prices for you. Bulk discounts, flexible payment terms, and transparent pricing.",
    },
    {
      icon: Leaf,
      title: "Sustainable Practices",
      description:
        "Committed to environmental responsibility through eco-friendly products, efficient logistics, and comprehensive waste management services.",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-kagebs-blue text-sm font-semibold tracking-[0.2em] uppercase">
              Why Choose Us
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Why KAGEBS is Your Best Partner
          </motion.h2>

          <motion.p
            className="text-gray-400 text-lg mt-4 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            We go beyond supply - we build partnerships that help your business
            thrive with quality products, expert service, and reliable delivery.
          </motion.p>
        </div>

        {/* Reasons Grid with Images */}
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
          {/* Image */}
          <motion.div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/african-american-people-looking-supplies-list-pc-working-with-computer-check-inventory-logistics-employees-organizing-merchandise-shelves-warehouse-space-handheld-shot.jpg"
              alt="KAGEBS Team at Work"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>

          {/* Reasons List */}
          <div className="space-y-6 order-1 lg:order-2">
            {reasons.slice(0, 3).map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-4 group"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-kagebs-blue/20 rounded-xl flex items-center justify-center group-hover:bg-kagebs-blue transition-colors duration-300">
                  <reason.icon className="w-7 h-7 text-kagebs-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-kagebs-blue transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Second Row - Reversed */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Reasons List */}
          <div className="space-y-6">
            {reasons.slice(3, 6).map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-4 group"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-kagebs-burgundy/20 rounded-xl flex items-center justify-center group-hover:bg-kagebs-burgundy transition-colors duration-300">
                  <reason.icon className="w-7 h-7 text-kagebs-burgundy group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-kagebs-burgundy transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Image */}
          <motion.div
            className="relative aspect-[4/3] rounded-3xl overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Image
              src="/smiling-african-man-working-distribution-warehouse.jpg"
              alt="KAGEBS Delivery Services"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyKAGEBS;

