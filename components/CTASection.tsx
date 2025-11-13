"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

const CTASection = () => {
  return (
    <section className="relative bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/african-american-logistics-managers-discussing-inventory-management-software-while-checking-goods-stock-laptop-distribution-department-employees-talking-about-supply-chain-storehouse.jpg"
              alt="KAGEBS Team"
              fill
              className="object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-kagebs-blue/95 via-kagebs-blue/85 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 p-8 md:p-12 lg:p-16">
            {/* Left Content */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="text-white/80 text-sm font-semibold tracking-[0.2em] uppercase">
                  Get Started Today
                </span>
              </motion.div>

              <motion.h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Ready to Transform Your Supply Chain?
              </motion.h2>

              <motion.p
                className="text-white/90 text-lg leading-relaxed"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Let&apos;s discuss how KAGEBS can meet your supply needs. Get a free
                consultation and custom quote today.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-4 pt-4"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <button className="group bg-white hover:bg-kagebs-burgundy text-kagebs-blue hover:text-white font-semibold px-8 py-4 rounded-xl flex items-center gap-2 transition-all duration-300 hover:scale-105 shadow-xl">
                  Request a Quote
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                <button className="bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:bg-white hover:text-kagebs-blue text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105">
                  Schedule Consultation
                </button>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                    500+
                  </div>
                  <div className="text-white/80 text-sm">Clients</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                    1000+
                  </div>
                  <div className="text-white/80 text-sm">Products</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                    98%
                  </div>
                  <div className="text-white/80 text-sm">Satisfaction</div>
                </div>
              </motion.div>
            </div>

            {/* Right Contact Info */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <h3 className="text-white font-bold text-xl mb-6">
                  Contact Information
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm mb-1">Phone</p>
                      <p className="text-white font-semibold">+255 XXX XXX XXX</p>
                      <p className="text-white font-semibold">+255 XXX XXX XXX</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm mb-1">Email</p>
                      <p className="text-white font-semibold">info@kagebs.co.tz</p>
                      <p className="text-white font-semibold">sales@kagebs.co.tz</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm mb-1">Location</p>
                      <p className="text-white font-semibold">
                        Dar es Salaam, Tanzania
                      </p>
                      <p className="text-white/80 text-sm">
                        Serving all 26 regions
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <h3 className="text-white font-bold text-lg mb-4">
                  Business Hours
                </h3>
                <div className="space-y-2 text-white">
                  <div className="flex justify-between">
                    <span className="text-white/70">Mon - Fri:</span>
                    <span className="font-semibold">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Saturday:</span>
                    <span className="font-semibold">9:00 AM - 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/70">Sunday:</span>
                    <span className="font-semibold">Closed</span>
                  </div>
                  <div className="pt-2 mt-2 border-t border-white/20">
                    <p className="text-white/90 text-sm">
                      24/7 Emergency Hotline Available
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

