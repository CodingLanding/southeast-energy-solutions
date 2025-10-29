'use client';

import { useState } from 'react';
import Link from 'next/link';

interface NavProps {
  onCtaClick: () => void;
}

export default function Navigation({ onCtaClick }: NavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-md z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-gold cursor-pointer hover:opacity-80 transition">
              SE Energy
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-gold font-medium transition"
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-gold font-medium transition flex items-center gap-1">
                Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  href="/residential"
                  className="block px-4 py-3 text-gray-700 hover:bg-gold/10 hover:text-gold first:rounded-t-lg transition"
                >
                  Residential Solar
                </Link>
                <Link
                  href="/commercial"
                  className="block px-4 py-3 text-gray-700 hover:bg-gold/10 hover:text-gold transition"
                >
                  Commercial Solar
                </Link>
                <Link
                  href="/tesla"
                  className="block px-4 py-3 text-gray-700 hover:bg-gold/10 hover:text-gold last:rounded-b-lg transition"
                >
                  Tesla Power Roof
                </Link>
              </div>
            </div>

            <Link
              href="/about"
              className="text-gray-700 hover:text-gold font-medium transition"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className="text-gray-700 hover:text-gold font-medium transition"
            >
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={onCtaClick}
              className="hidden md:block px-6 py-2 bg-gold text-black font-bold rounded-lg hover:bg-yellow-500 transition-colors"
            >
              Get Quote
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gold/10 hover:text-gold transition"
              >
                Home
              </Link>

              {/* Mobile Services Dropdown */}
              <div>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full text-left px-3 py-2 rounded-md text-gray-700 hover:bg-gold/10 hover:text-gold flex items-center justify-between transition"
                >
                  Services
                  <svg
                    className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>
                {servicesOpen && (
                  <div className="pl-4 space-y-1">
                    <Link
                      href="/residential"
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-gold transition"
                    >
                      Residential Solar
                    </Link>
                    <Link
                      href="/commercial"
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-gold transition"
                    >
                      Commercial Solar
                    </Link>
                    <Link
                      href="/tesla"
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-gold transition"
                    >
                      Tesla Power Roof
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/about"
                className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gold/10 hover:text-gold transition"
              >
                About Us
              </Link>

              <Link
                href="/contact"
                className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gold/10 hover:text-gold transition"
              >
                Contact
              </Link>

              <button
                onClick={onCtaClick}
                className="w-full mt-4 px-4 py-2 bg-gold text-black font-bold rounded-lg hover:bg-yellow-500 transition-colors"
              >
                Get Quote
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}