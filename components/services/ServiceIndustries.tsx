"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, Heart, Factory, Pickaxe, Fuel, Wheat } from "lucide-react";

interface ServiceIndustriesProps {
  industries: Array<{
    name: string;
    icon: string;
  }>;
}

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Heart,
  Factory,
  Pickaxe,
  Fuel,
  Wheat,
};

const ServiceIndustries: React.FC<ServiceIndustriesProps> = ({ industries }) => {
  return (
    <section className="relative bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Industries We Serve
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const Icon = iconMap[industry.icon] || Building2;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center hover:border-kagebs-blue transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-kagebs-blue/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-kagebs-blue transition-colors duration-300">
                  <Icon className="w-8 h-8 text-kagebs-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-kagebs-blue transition-colors duration-300">
                  {industry.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceIndustries;

