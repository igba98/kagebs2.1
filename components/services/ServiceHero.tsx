"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ServiceHeroProps {
  data: {
    title: string;
    subtitle: string;
    image: string;
  };
}

const ServiceHero: React.FC<ServiceHeroProps> = ({ data }) => {
  return (
    <section className="relative bg-black pt-32 pb-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {data.title}
            </motion.h1>

            <motion.p
              className="text-gray-400 text-lg md:text-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {data.subtitle}
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <a
                href={`mailto:info@kagebs.co.tz?subject=Service Inquiry: ${data.title}&body=Hello KAGEBS,%0D%0A%0D%0AI would like to inquire about your ${data.title} service.%0D%0A%0D%0APlease provide more information and pricing.%0D%0A%0D%0AThank you.`}
                className="group bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-8 py-4 rounded-xl flex items-center gap-2 transition-all duration-300 hover:scale-105"
              >
                Request Quote
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <button className="bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:bg-white hover:text-black text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300">
                Download Catalog
              </button>
            </motion.div>
          </div>

          <motion.div
            className="relative aspect-square rounded-3xl overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Image
              src={data.image}
              alt={data.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;

