"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Heart, GraduationCap, Hotel, Landmark, Factory, UtensilsCrossed, Briefcase } from "lucide-react";

const IndustriesServed = () => {
  const industries = [
    {
      id: 1,
      icon: Building2,
      title: "Construction & Engineering",
      description: "Complete safety equipment and protective gear for construction sites, infrastructure projects, and engineering works across Tanzania.",
      hasImage: false,
    },
    {
      id: 2,
      icon: Heart,
      title: "Healthcare & Medical",
      description: "Medical-grade safety equipment, uniforms, and supplies for hospitals, clinics, and healthcare facilities.",
      hasImage: true,
      image: "/portrait-man-wearing-mask.jpg",
    },
    {
      id: 3,
      icon: GraduationCap,
      title: "Education & Training",
      description: "Stationery supplies, student uniforms, mattresses, and equipment for schools, universities, and training centers.",
      hasImage: false,
    },
    {
      id: 4,
      icon: Hotel,
      title: "Hospitality & Tourism",
      description: "Custom uniforms, linens, and supplies for hotels, restaurants, and tourism establishments.",
      hasImage: true,
      image: "/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg",
    },
    {
      id: 5,
      icon: Landmark,
      title: "Government & Public Sector",
      description: "Comprehensive supply solutions for government offices, public institutions, and municipal services.",
      hasImage: false,
    },
    {
      id: 6,
      icon: Factory,
      title: "Manufacturing & Industrial",
      description: "Industrial safety equipment, protective gear, and workplace solutions for manufacturing facilities.",
      hasImage: true,
      image: "/worker-uniform-with-hard-hat-protective-glasses.jpg",
    },
    {
      id: 7,
      icon: UtensilsCrossed,
      title: "Food & Beverage",
      description: "Food-safe uniforms, safety equipment, and supplies for restaurants, food processing, and beverage industries.",
      hasImage: false,
    },
    {
      id: 8,
      icon: Briefcase,
      title: "Corporate & SMEs",
      description: "Office supplies, corporate uniforms, and business solutions for companies of all sizes across Tanzania.",
      hasImage: false,
    },
  ];

  return (
    <section className="relative bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="text-gray-500 text-sm font-semibold tracking-[0.2em] uppercase">
              Industries We Serve
            </span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We supply with precision always
            </motion.h2>

            <motion.button
              className="group flex items-center gap-2 text-white hover:text-kagebs-blue transition-colors duration-300 text-lg font-semibold"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              More details
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </div>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative rounded-3xl overflow-hidden ${
                industry.hasImage ? "row-span-2" : ""
              }`}
            >
              {industry.hasImage ? (
                // Card with Image
                <div className="relative h-full min-h-[400px] lg:min-h-[500px]">
                  <Image
                    src={industry.image!}
                    alt={industry.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div className="mb-4">
                      <industry.icon className="w-12 h-12 text-white" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">
                      {industry.title}
                    </h3>
                    <p className="text-gray-300 text-sm md:text-base mb-6">
                      {industry.description}
                    </p>
                    <button className="w-14 h-14 rounded-full bg-kagebs-blue hover:bg-kagebs-burgundy flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                      <ArrowRight className="w-6 h-6 text-white" />
                    </button>
                  </div>
                </div>
              ) : (
                // Card without Image (Light background)
                <div className="bg-gray-900 border border-gray-800 h-full p-8 hover:border-kagebs-blue transition-colors duration-300">
                  <div className="mb-6">
                    <industry.icon className="w-12 h-12 text-gray-400 group-hover:text-kagebs-blue transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-kagebs-blue transition-colors duration-300">
                    {industry.title}
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base mb-6">
                    {industry.description}
                  </p>
                  <button className="w-12 h-12 rounded-full bg-gray-800 group-hover:bg-kagebs-blue flex items-center justify-center transition-all duration-300">
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <button className="bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-10 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-kagebs-blue/30">
            View All Industries
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default IndustriesServed;

