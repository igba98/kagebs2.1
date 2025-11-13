'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Shield, FileText, Shirt, Bed, Truck } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      icon: Shield,
      title: 'Safety Equipment',
      description: 'Complete range of personal protective equipment for construction, healthcare, and industrial sectors. From boots to helmets, gloves to reflective gear.',
      image: '/worker-uniform-with-hard-hat-protective-glasses.jpg',
    },
    {
      id: 2,
      icon: FileText,
      title: 'Stationery Supply',
      description: 'Premium office supplies for businesses, schools, and events. Standard inventory or fully customized - we deliver what you need, when you need it.',
      image: '/school-stationery-isolated-white-background.jpg',
    },
    {
      id: 3,
      icon: Shirt,
      title: 'Custom Uniforms',
      description: 'End-to-end uniform solutions from concept to creation. Professional design, expert tailoring, perfect fit for any organization, any industry.',
      image: '/view-colorful-t-shirts-hangers-exposed-clothes-shop.jpg',
    },
    {
      id: 4,
      icon: Bed,
      title: 'Mattress Supply',
      description: 'Quality mattresses for schools, camps, projects, and institutions. Comfortable, durable, and affordably priced for bulk orders across Tanzania.',
      image: '/portrait-man-wearing-mask.jpg',
    },
    {
      id: 5,
      icon: Truck,
      title: 'Waste Management',
      description: 'Professional waste collection and management services. Reliable truck services for businesses, institutions, and communities nationwide.',
      image: '/african-american-logistics-managers-discussing-inventory-management-software-while-checking-goods-stock-laptop-distribution-department-employees-talking-about-supply-chain-storehouse.jpg',
    },
  ];

  return (
    <section className="relative bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-kagebs-blue text-sm font-semibold tracking-[0.2em] uppercase">
              Our Services
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 leading-tight max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Reliable, durable and cost effective supply solutions
          </motion.h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-gray-900 rounded-3xl p-6 h-full hover:shadow-2xl hover:shadow-kagebs-blue/20 transition-all duration-300 hover:-translate-y-2 border border-gray-800">
                {/* Image Container */}
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:bg-kagebs-blue transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-kagebs-blue group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-kagebs-blue transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <button className="text-kagebs-blue font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
                    Learn More
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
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
            View All Services
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

