"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "Industries", href: "/industries" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { name: "Safety Equipment", href: "/services/safety-equipment" },
    { name: "Stationery Supply", href: "/services/stationery" },
    { name: "Custom Uniforms", href: "/services/uniforms" },
    { name: "Mattress Supply", href: "/services/mattresses" },
    { name: "Waste Management", href: "/services/waste-management" },
  ];

  return (
    <footer className="relative bg-black border-t border-gray-800">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info - Takes 2 columns on large screens */}
          <div className="lg:col-span-2 space-y-6">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative w-10 h-10">
                <Image
                  src="/logos/kagebslogo.png"
                  alt="KAGEBS Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-white text-2xl font-bold">KAGEBS</span>
            </Link>

            <p className="text-gray-400 leading-relaxed max-w-md">
              Tanzania&apos;s premier supply solutions partner. Delivering excellence
              in safety equipment, custom uniforms, stationery, and workplace
              solutions across all 26 regions.
            </p>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="text-white font-semibold">Stay Updated</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-kagebs-blue transition-colors"
                />
                <button className="px-6 py-3 bg-kagebs-blue hover:bg-kagebs-burgundy text-white rounded-lg transition-colors duration-300 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-gray-900 hover:bg-kagebs-blue border border-gray-800 hover:border-kagebs-blue rounded-lg flex items-center justify-center transition-all duration-300 group"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-900 hover:bg-kagebs-blue border border-gray-800 hover:border-kagebs-blue rounded-lg flex items-center justify-center transition-all duration-300 group"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-900 hover:bg-kagebs-blue border border-gray-800 hover:border-kagebs-blue rounded-lg flex items-center justify-center transition-all duration-300 group"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-900 hover:bg-kagebs-blue border border-gray-800 hover:border-kagebs-blue rounded-lg flex items-center justify-center transition-all duration-300 group"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-kagebs-blue transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-4 h-0.5 bg-kagebs-blue transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-400 hover:text-kagebs-blue transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-4 h-0.5 bg-kagebs-blue transition-all duration-300" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-kagebs-blue flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Dar es Salaam, Tanzania
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    Serving all 26 regions
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-kagebs-blue flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">+255 XXX XXX XXX</p>
                  <p className="text-gray-400 text-sm">+255 XXX XXX XXX</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-kagebs-blue flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-400 text-sm">info@kagebs.co.tz</p>
                  <p className="text-gray-400 text-sm">sales@kagebs.co.tz</p>
                </div>
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-gray-800">
              <p className="text-gray-500 text-xs mb-2">Business Hours:</p>
              <p className="text-gray-400 text-sm">Mon-Fri: 8AM - 6PM</p>
              <p className="text-gray-400 text-sm">Sat: 9AM - 2PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {currentYear} KAGEBS. All rights reserved. Built with excellence
              for Tanzania.
            </p>

            <div className="flex flex-wrap gap-6 text-sm">
              <Link
                href="/privacy"
                className="text-gray-500 hover:text-kagebs-blue transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-500 hover:text-kagebs-blue transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/sitemap"
                className="text-gray-500 hover:text-kagebs-blue transition-colors"
              >
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-kagebs-blue hover:bg-kagebs-burgundy text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-50"
        aria-label="Scroll to top"
      >
        <ArrowRight className="w-6 h-6 -rotate-90" />
      </button>
    </footer>
  );
};

export default Footer;

