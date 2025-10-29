'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import BrandsCarousel from '@/components/BrandsCarousel';
import StatsSection from '@/components/StatsSection';
import AwardsSection from '@/components/AwardsSection';
import PortfolioSection from '@/components/PortfolioSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import { FinalCTASection, Footer } from '@/components/CTAandFooter';
import LeadFormModal from '@/components/LeadFormModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCtaClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation onCtaClick={handleCtaClick} />

      {/* Add padding top to account for fixed nav */}
      <div className="pt-16">
        {/* Hero Section */}
        <div id="hero">
          <HeroSection onCtaClick={handleCtaClick} />
        </div>

        {/* Brands Carousel */}
        <div id="brands">
          <BrandsCarousel />
        </div>

        {/* Stats Section */}
        <div id="stats">
          <StatsSection />
        </div>

        {/* Awards & Certifications */}
        <div id="awards">
          <AwardsSection />
        </div>

        {/* Portfolio */}
        <div id="portfolio">
          <PortfolioSection />
        </div>

        {/* Residential Section */}
        <div id="residential" className="scroll-mt-16">
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-4xl font-bold mb-4">Residential Solar Solutions</h2>
              <p className="text-gray-600 mb-8">
                Power your home with clean, renewable energy. Our residential solar systems are designed to maximize efficiency and savings for homeowners across the Southeast.
              </p>
            </div>
          </section>
        </div>

        {/* Commercial Section */}
        <div id="commercial" className="scroll-mt-16">
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-4xl font-bold mb-4">Commercial Solar Solutions</h2>
              <p className="text-gray-600 mb-8">
                Reduce operating costs and enhance your business sustainability. Our commercial solar systems deliver strong ROI and long-term energy independence.
              </p>
            </div>
          </section>
        </div>

        {/* Tesla Section */}
        <div id="tesla" className="scroll-mt-16">
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-4xl font-bold mb-4">Tesla Power Roof</h2>
              <p className="text-gray-600 mb-8">
                The future of residential roofing. Combine solar energy generation with premium durability and stunning aesthetics.
              </p>
            </div>
          </section>
        </div>

        {/* About Section */}
        <div id="about" className="scroll-mt-16">
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-4xl font-bold mb-4">About Us</h2>
              <p className="text-gray-600 mb-8">
                With over 10 years of experience, Southeast Energy Solutions is the trusted leader in solar installation across the Southeast. Our certified team is committed to delivering excellence in every project.
              </p>
            </div>
          </section>
        </div>

        {/* Contact Section */}
        <div id="contact" className="scroll-mt-16">
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
              <p className="text-gray-600 mb-8">
                Ready to go solar? Get in touch with our team today.
              </p>
              <div className="space-y-4">
                <p className="text-lg"><strong>Phone:</strong> 1-800-SOLAR-SE</p>
                <p className="text-lg"><strong>Email:</strong> info@seenergy.com</p>
                <p className="text-lg"><strong>Hours:</strong> Mon-Fri: 8AM-6PM EST</p>
              </div>
            </div>
          </section>
        </div>

        {/* Testimonials */}
        <div id="testimonials">
          <TestimonialsSection />
        </div>

        {/* FAQ */}
        <div id="faq">
          <FAQSection />
        </div>

        {/* Final CTA */}
        <FinalCTASection onCtaClick={handleCtaClick} />

        {/* Footer */}
        <Footer />
      </div>

      {/* Modal */}
      <LeadFormModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </main>
  );
}