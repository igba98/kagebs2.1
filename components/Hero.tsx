'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: 0,
      image: '/portrait-happy-young-african-man-worker-standing-warehouse-storage-facility.jpg',
      title: 'Solutions that exceed expectations',
      description: 'Delivering excellence in safety equipment, custom uniforms, and workplace solutions across Tanzania with reliability you can trust.',
    },
    {
      id: 1,
      image: '/smiling-african-man-working-distribution-warehouse.jpg',
      title: 'Quality products for every industry',
      description: 'From construction to healthcare, we provide comprehensive supply solutions tailored to your specific needs.',
    },
    {
      id: 2,
      image: '/african-american-logistics-managers-discussing-inventory-management-software-while-checking-goods-stock-laptop-distribution-department-employees-talking-about-supply-chain-storehouse.jpg',
      title: 'Fast delivery nationwide',
      description: 'Professional logistics and on-time delivery to any part of Tanzania. Your success is our priority.',
    },
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Images with Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <Image
            src={slides[activeSlide].image}
            alt={slides[activeSlide].title}
            fill
            className="object-cover"
            priority
            quality={100}
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 flex items-center">
        <div className="grid lg:grid-cols-12 gap-8 w-full items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-6 pt-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                  {slides[activeSlide].title}
                </h1>

                {/* Description */}
                <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
                  {slides[activeSlide].description}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href="/services"
                    className="group bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-kagebs-blue/30"
                  >
                    Explore Services
                  </a>
                  <a
                    href="mailto:info@kagebs.co.tz?subject=General Quote Request&body=Hello KAGEBS,%0D%0A%0D%0AI would like to request a quote for your products/services.%0D%0A%0D%0APlease contact me with more information.%0D%0A%0D%0AThank you."
                    className="group bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:bg-white hover:text-black text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105"
                  >
                    Request Quote
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side - Image Thumbnails */}
          <div className="lg:col-span-4 flex lg:justify-end items-center">
            <div className="flex lg:flex-col gap-4">
              {slides.map((slide, index) => (
                <motion.button
                  key={slide.id}
                  onClick={() => setActiveSlide(index)}
                  className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden transition-all duration-300 ${
                    activeSlide === index
                      ? 'ring-4 ring-kagebs-blue scale-110'
                      : 'ring-2 ring-white/30 hover:ring-white/60 scale-100 hover:scale-105'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Image
                    src={slide.image}
                    alt={`Slide ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                  {/* Active Indicator */}
                  {activeSlide === index && (
                    <motion.div
                      className="absolute inset-0 border-4 border-kagebs-blue rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-white rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

