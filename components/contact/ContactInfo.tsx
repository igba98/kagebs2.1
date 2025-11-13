"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      primary: "+255 XXX XXX XXX",
      secondary: "+255 XXX XXX XXX",
      description: "Mon-Sat: 8AM - 6PM",
      action: "tel:+255XXXXXXXXX",
      color: "from-blue-600 to-blue-400",
    },
    {
      icon: Mail,
      title: "Email Us",
      primary: "info@kagebs.co.tz",
      secondary: "sales@kagebs.co.tz",
      description: "We reply within 2 hours",
      action: "mailto:info@kagebs.co.tz",
      color: "from-kagebs-blue to-kagebs-blue-light",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      primary: "Dar es Salaam, Tanzania",
      secondary: "Main Office & Warehouse",
      description: "Mon-Fri: 8AM - 5PM",
      action: "#map",
      color: "from-kagebs-burgundy to-kagebs-burgundy-light",
    },
  ];

  const socialMedia = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.title}
              href={method.action}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-kagebs-blue transition-all duration-300 overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <method.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4">
                  {method.title}
                </h3>

                {/* Contact Details */}
                <div className="space-y-2 mb-4">
                  <p className="text-kagebs-blue font-semibold text-lg">
                    {method.primary}
                  </p>
                  <p className="text-gray-400">{method.secondary}</p>
                </div>

                {/* Description */}
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{method.description}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Social Media */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>
          <div className="flex justify-center gap-4">
            {socialMedia.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-12 h-12 bg-gray-900 border border-gray-800 rounded-xl flex items-center justify-center hover:bg-kagebs-blue hover:border-kagebs-blue transition-all duration-300 group"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactInfo;

