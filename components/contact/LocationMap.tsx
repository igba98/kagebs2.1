"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const LocationMap = () => {
  const locations = [
    {
      city: "Dar es Salaam",
      address: "Main Office & Warehouse",
      details: "Plot 123, Industrial Area",
      phone: "+255 XXX XXX XXX",
      email: "dar@kagebs.co.tz",
      hours: "Mon-Fri: 8AM - 5PM, Sat: 8AM - 1PM",
    },
    {
      city: "Arusha",
      address: "Northern Branch",
      details: "Njiro Road, Commercial District",
      phone: "+255 XXX XXX XXX",
      email: "arusha@kagebs.co.tz",
      hours: "Mon-Fri: 8AM - 5PM",
    },
    {
      city: "Mwanza",
      address: "Lake Zone Office",
      details: "Kenyatta Road",
      phone: "+255 XXX XXX XXX",
      email: "mwanza@kagebs.co.tz",
      hours: "Mon-Fri: 8AM - 5PM",
    },
  ];

  return (
    <section id="map" className="relative bg-gradient-to-b from-black via-gray-900 to-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Our Locations
          </h2>
          <p className="text-gray-400 text-lg">
            Visit us at any of our offices across Tanzania
          </p>
        </motion.div>

        {/* Map Placeholder */}
        <motion.div
          className="relative h-[400px] md:h-[500px] bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Placeholder for actual map - you can integrate Google Maps or Mapbox here */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-kagebs-blue mx-auto mb-4" />
              <p className="text-white text-xl font-semibold mb-2">
                Interactive Map Coming Soon
              </p>
              <p className="text-gray-400">
                Dar es Salaam, Tanzania
              </p>
            </div>
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        {/* Location Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <motion.div
              key={location.city}
              className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 hover:border-kagebs-blue transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* City Badge */}
              <div className="inline-block bg-kagebs-blue/20 px-4 py-2 rounded-full mb-6">
                <span className="text-kagebs-blue font-semibold">{location.city}</span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {location.address}
              </h3>
              <p className="text-gray-400 mb-6">{location.details}</p>

              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-kagebs-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-kagebs-blue" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">{location.phone}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-kagebs-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-kagebs-blue" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">{location.email}</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-kagebs-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-kagebs-blue" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{location.hours}</p>
                  </div>
                </div>
              </div>

              {/* Get Directions Button */}
              <button className="w-full mt-6 bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:bg-kagebs-blue hover:border-kagebs-blue text-white font-semibold py-3 rounded-xl transition-all duration-300">
                Get Directions
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationMap;

