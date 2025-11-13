"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Shield, Users, Sparkles } from "lucide-react";

const MissionVisionValues = () => {
  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Uncompromising commitment to workplace safety in every decision and action we take.",
    },
    {
      icon: Users,
      title: "Customer Excellence",
      description: "Dedicated to exceeding customer expectations with personalized service and support.",
    },
    {
      icon: Sparkles,
      title: "Quality Assurance",
      description: "Premium products that meet international standards with rigorous quality control.",
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Constantly evolving and improving our solutions to meet changing market needs.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "Transparent business practices built on trust, honesty, and ethical conduct.",
    },
    {
      icon: Eye,
      title: "Community Impact",
      description: "Committed to making a positive difference in Tanzanian communities we serve.",
    },
  ];

  return (
    <section className="relative bg-black py-20 px-6 md:px-12 lg:px-20">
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
              What Drives Us
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our Mission, Vision & Values
          </motion.h2>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-kagebs-blue to-kagebs-blue-light rounded-3xl p-8 md:p-10 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Our Vision
              </h3>
              <p className="text-white/90 text-lg leading-relaxed">
                To be East Africa&apos;s leading supply solutions provider, ensuring
                every workplace is safe, efficient, and productive.
              </p>
            </div>
          </motion.div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-kagebs-burgundy to-kagebs-burgundy-light rounded-3xl p-8 md:p-10 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Our Mission
              </h3>
              <p className="text-white/90 text-lg leading-relaxed">
                Delivering world-class safety equipment, quality supplies, and
                exceptional service to businesses across Tanzania, empowering
                them to focus on what they do best.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <div>
          <motion.h3
            className="text-2xl md:text-3xl font-bold text-white text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Core Values
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-kagebs-blue transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-kagebs-blue/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-kagebs-blue/30 transition-colors duration-300">
                  <value.icon className="w-6 h-6 text-kagebs-blue" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-kagebs-blue transition-colors duration-300">
                  {value.title}
                </h4>
                <p className="text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionValues;

