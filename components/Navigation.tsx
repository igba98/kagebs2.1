'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/', hasDropdown: false },
    { name: 'About', href: '/about', hasDropdown: false },
    { name: 'Services', href: '/services', hasDropdown: true },
    { name: 'Products', href: '/products', hasDropdown: true },
    { name: 'Contact', href: '/contact', hasDropdown: false },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative w-10 h-10">
              <Image
                src="/logos/kagebslogo.png"
                alt="KAGEBS Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-white text-2xl font-bold">KAGEBS</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-white hover:text-kagebs-blue transition-colors duration-300 text-base font-medium"
                >
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                  )}
                </Link>

                {/* Services Dropdown */}
                {item.name === "Services" && item.hasDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden z-50">
                    <Link
                      href="/services/safety-equipment"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300 border-b border-gray-800"
                    >
                      Safety Equipment
                    </Link>
                    <Link
                      href="/services/stationery"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300 border-b border-gray-800"
                    >
                      Stationery Supply
                    </Link>
                    <Link
                      href="/services/uniforms"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300 border-b border-gray-800"
                    >
                      Custom Uniforms
                    </Link>
                    <Link
                      href="/services/mattresses"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300 border-b border-gray-800"
                    >
                      Mattress Supply
                    </Link>
                    <Link
                      href="/services/waste-management"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300"
                    >
                      Waste Management
                    </Link>
                  </div>
                )}

                {/* Products Dropdown */}
                {item.name === "Products" && item.hasDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden z-50">
                    <Link
                      href="/products"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300 border-b border-gray-800"
                    >
                      All Products
                    </Link>
                    <Link
                      href="/products/safety"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300 border-b border-gray-800"
                    >
                      Safety Equipment
                    </Link>
                    <Link
                      href="/products/office"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300 border-b border-gray-800"
                    >
                      Office Supplies
                    </Link>
                    <Link
                      href="/products/uniforms"
                      className="block px-6 py-3 text-white hover:bg-kagebs-blue hover:text-white transition-colors duration-300"
                    >
                      Uniforms
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Quote Button */}
            <a
              href="mailto:info@kagebs.co.tz?subject=Quote Request&body=Hello KAGEBS,%0D%0A%0D%0AI would like to request a quote for your products/services.%0D%0A%0D%0APlease contact me with more information.%0D%0A%0D%0AThank you."
              className="bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-kagebs-blue/30"
            >
              Get Quote
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors duration-300"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden py-4 border-t border-white/10"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center justify-between px-4 py-3 text-white hover:bg-white/10 rounded-lg transition-colors duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
                {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
              </Link>
            ))}
            {/* Mobile Quote Button */}
            <div className="px-4 pt-4">
              <a
                href="mailto:info@kagebs.co.tz?subject=Quote Request&body=Hello KAGEBS,%0D%0A%0D%0AI would like to request a quote for your products/services.%0D%0A%0D%0APlease contact me with more information.%0D%0A%0D%0AThank you."
                className="w-full bg-gradient-to-r from-kagebs-blue to-kagebs-blue-light hover:from-kagebs-burgundy hover:to-kagebs-burgundy-light text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 block text-center"
              >
                Get Quote
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

