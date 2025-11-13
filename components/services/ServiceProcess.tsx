"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, FileCheck, Package, Truck } from "lucide-react";

const ServiceProcess = () => {
  const steps = [
    {
      icon: MessageSquare,
      title: "Consultation",
      description: "Discuss your needs with our expert team",
    },
    {
      icon: FileCheck,
      title: "Quote & Order",
      description: "Receive detailed quote and place your order",
    },
    {
      icon: Package,
      title: "Preparation",
      description: "We prepare and quality-check your items",
    },
    {
      icon: Truck,
      title: "Delivery",
      description: "Fast delivery to your location nationwide",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How We Work
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg mt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Simple, transparent process from start to finish
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative text-center"
            >
              <div className="mb-6">
                <div className="w-20 h-20 bg-kagebs-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-10 h-10 text-kagebs-blue" />
                </div>
                <div className="text-5xl font-bold text-gray-800">{index + 1}</div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceProcess;

