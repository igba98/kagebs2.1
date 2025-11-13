"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Eng. John Mwangi",
      position: "Project Manager",
      company: "Tanzania Construction Ltd",
      image: "/portrait-happy-young-african-man-worker-standing-warehouse-storage-facility.jpg",
      rating: 5,
      text: "KAGEBS transformed our construction site safety standards. Their equipment quality is exceptional and delivery is always on time. The team is professional and understands our needs perfectly.",
    },
    {
      id: 2,
      name: "Grace Komba",
      position: "Operations Manager",
      company: "Serengeti Grill House",
      image: "/smiling-african-man-working-distribution-warehouse.jpg",
      rating: 5,
      text: "From design to delivery, their uniform service is impeccable. Our restaurant staff look professional and the quality has lasted beyond expectations. Highly recommended for any hospitality business.",
    },
    {
      id: 3,
      name: "Dr. Hassan Bakari",
      position: "Facility Manager",
      company: "Karibu Medical Center",
      image: "/portrait-man-wearing-mask.jpg",
      rating: 5,
      text: "We trust KAGEBS for all our medical supplies and safety equipment. Their understanding of healthcare requirements and commitment to quality makes them our preferred partner.",
    },
    {
      id: 4,
      name: "Sr. Mary Nguvu",
      position: "Principal",
      company: "St. Francis Secondary School",
      image: "/smiling-university-student-with-meter-holding-paper.jpg",
      rating: 5,
      text: "Best stationery supplier in Tanzania! They handle our school's bulk orders efficiently and the customized materials are perfect. Their service is reliable and affordable.",
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-kagebs-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-kagebs-burgundy/10 rounded-full blur-3xl" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-kagebs-blue text-sm font-semibold tracking-[0.2em] uppercase">
              Testimonials
            </span>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            What Our Clients Say
          </motion.h2>

          <motion.p
            className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Join 500+ satisfied clients who trust KAGEBS for their supply needs
          </motion.p>
        </div>

        {/* Testimonial Card */}
        <div className="relative max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 border border-gray-700 shadow-2xl"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Image Section */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    {/* Quote Icon Background */}
                    <div className="absolute -top-4 -left-4 w-16 h-16 bg-kagebs-blue rounded-full flex items-center justify-center">
                      <Quote className="w-8 h-8 text-white" fill="currentColor" />
                    </div>
                    
                    {/* Client Image */}
                    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-kagebs-blue">
                      <Image
                        src={testimonials[activeIndex].image}
                        alt={testimonials[activeIndex].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex-1">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-white text-lg md:text-xl leading-relaxed mb-6">
                    &ldquo;{testimonials[activeIndex].text}&rdquo;
                  </p>

                  {/* Client Info */}
                  <div>
                    <h4 className="text-white font-bold text-xl mb-1">
                      {testimonials[activeIndex].name}
                    </h4>
                    <p className="text-gray-400">
                      {testimonials[activeIndex].position}
                    </p>
                    <p className="text-kagebs-blue font-semibold">
                      {testimonials[activeIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-gray-800 hover:bg-kagebs-blue border border-gray-700 hover:border-kagebs-blue flex items-center justify-center transition-all duration-300 group"
            >
              <ChevronLeft className="w-6 h-6 text-gray-400 group-hover:text-white" />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-8 bg-kagebs-blue"
                      : "w-2 bg-gray-600 hover:bg-gray-500"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-gray-800 hover:bg-kagebs-blue border border-gray-700 hover:border-kagebs-blue flex items-center justify-center transition-all duration-300 group"
            >
              <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-white" />
            </button>
          </div>

          {/* Counter */}
          <div className="text-center mt-6">
            <span className="text-gray-500 text-sm">
              {activeIndex + 1} / {testimonials.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

