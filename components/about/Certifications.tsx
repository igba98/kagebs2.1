"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle, Shield, TrendingUp } from "lucide-react";

const Certifications = () => {
  const achievements = [
    {
      icon: Award,
      title: "ISO 9001:2015 Certified",
      description: "Quality Management System Certification",
    },
    {
      icon: Shield,
      title: "Safety Standards Compliance",
      description: "Meeting international workplace safety regulations",
    },
    {
      icon: CheckCircle,
      title: "Tanzania Bureau of Standards",
      description: "Certified supplier of quality products",
    },
    {
      icon: TrendingUp,
      title: "Business Excellence Award",
      description: "Recognized for outstanding service 2024",
    },
  ];

  const partners = [
    "Tanzania Chamber of Commerce",
    "Dar es Salaam Business Association",
    "East African Safety Equipment Network",
    "Tanzania Manufacturers Association",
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
              Trust & Credibility
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Certifications & Partnerships
          </motion.h2>

          <motion.p
            className="text-gray-400 text-lg mt-4 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Our commitment to quality and excellence is recognized by leading
            industry bodies and certification authorities.
          </motion.p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center hover:border-kagebs-blue transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-kagebs-blue/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-kagebs-blue transition-colors duration-300">
                <achievement.icon className="w-8 h-8 text-kagebs-blue group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-kagebs-blue transition-colors duration-300">
                {achievement.title}
              </h3>
              <p className="text-gray-400 text-sm">{achievement.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-900 border border-gray-800 rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
            Our Strategic Partners
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center justify-center h-20 px-4 bg-gray-800 rounded-xl border border-gray-700 hover:border-kagebs-blue transition-colors duration-300"
              >
                <p className="text-gray-300 text-center text-sm font-semibold">
                  {partner}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              * We maintain partnerships with leading industry organizations to ensure
              the highest standards in all our operations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;

