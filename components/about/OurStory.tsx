"use client";

import React from "react";
import { motion } from "framer-motion";
import { Rocket, TrendingUp, Lightbulb, Target } from "lucide-react";

const OurStory = () => {
  const timeline = [
    {
      year: "2022",
      title: "The Beginning",
      icon: Rocket,
      description:
        "Founded with a vision to make quality safety equipment accessible to every Tanzanian business. Started with a small warehouse and a commitment to excellence.",
      stats: "Established in Dar es Salaam",
    },
    {
      year: "2023",
      title: "Rapid Growth",
      icon: TrendingUp,
      description:
        "Expanded our product line to include stationery, custom uniforms, and mattress supply. Opened regional distribution centers and reached the 200+ clients milestone.",
      stats: "200+ Clients",
    },
    {
      year: "2024",
      title: "Innovation Leader",
      icon: Lightbulb,
      description:
        "Introduced digital inventory management, launched waste management services, and expanded our team to 50+ professionals. Now serving 500+ clients nationwide.",
      stats: "500+ Clients",
    },
    {
      year: "2025",
      title: "Future Vision",
      icon: Target,
      description:
        "Continuing to innovate with sustainable solutions, expanding product lines, and strengthening our position as Tanzania's most trusted supply partner.",
      stats: "Expanding Horizons",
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
              Our Journey
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From Humble Beginnings to Industry Leader
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-kagebs-blue via-kagebs-blue-light to-kagebs-burgundy" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex items-center ${
                  index % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                } flex-col md:gap-8`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  } text-left mb-8 md:mb-0`}
                >
                  <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 hover:border-kagebs-blue transition-colors duration-300">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-kagebs-blue/20 rounded-lg flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-kagebs-blue" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="text-kagebs-blue font-semibold">
                          {item.stats}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Year Badge */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-kagebs-blue to-kagebs-blue-light rounded-full flex items-center justify-center border-4 border-black shadow-xl">
                    <span className="text-white font-bold text-lg">
                      {item.year.slice(2)}
                    </span>
                  </div>
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;

