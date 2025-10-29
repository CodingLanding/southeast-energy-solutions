'use client';

import Navigation from '@/components/Navigation';
import { Footer } from '@/components/CTAandFooter';
import { useState } from 'react';
import LeadFormModal from '@/components/LeadFormModal';

export default function ResidentialPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCtaClick = () => {
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-white">
      <Navigation onCtaClick={handleCtaClick} />
      
      <div className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold mb-6" style={{ color: '#f8b34b' }}>
              Residential Solar Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mb-8">
              Power your home with clean, renewable energy. Our residential solar systems are designed to maximize efficiency, savings, and your home's value.
            </p>
            <button
              onClick={handleCtaClick}
              className="px-8 py-3 bg-gold text-black font-bold rounded-lg hover:brightness-110 transition"
              style={{ backgroundColor: '#f8b34b' }}
            >
              Get Free Quote
            </button>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Why Choose Solar for Your Home?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>💰</div>
                <h3 className="text-2xl font-bold mb-4">Save on Energy Costs</h3>
                <p className="text-gray-600">
                  Average homeowners save $2,400-$3,500 per year on electricity bills. Over 25 years, that's over $75,000 in savings.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>🏡</div>
                <h3 className="text-2xl font-bold mb-4">Increase Home Value</h3>
                <p className="text-gray-600">
                  Homes with solar systems sell faster and for more money. Studies show solar adds an average of $15,000 to home value.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>🌍</div>
                <h3 className="text-2xl font-bold mb-4">Help the Environment</h3>
                <p className="text-gray-600">
                  Reduce your carbon footprint by switching to clean energy. One residential system eliminates 3-4 tons of CO2 annually.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Installation Process</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-4" style={{ color: '#f8b34b' }}>1</div>
                <h3 className="text-xl font-bold mb-2">Free Consultation</h3>
                <p className="text-gray-600">We assess your home and energy needs</p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold mb-4" style={{ color: '#f8b34b' }}>2</div>
                <h3 className="text-xl font-bold mb-2">Custom Quote</h3>
                <p className="text-gray-600">Detailed proposal with savings estimate</p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold mb-4" style={{ color: '#f8b34b' }}>3</div>
                <h3 className="text-xl font-bold mb-2">Installation</h3>
                <p className="text-gray-600">Professional 1-3 day installation</p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold mb-4" style={{ color: '#f8b34b' }}>4</div>
                <h3 className="text-xl font-bold mb-2">Monitoring</h3>
                <p className="text-gray-600">Real-time system performance tracking</p>
              </div>
            </div>
          </div>
        </section>

        {/* Financing */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Flexible Financing Options</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 border-2 border-gray-200 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Cash Purchase</h3>
                <p className="text-gray-600 mb-4">Own your system outright and maximize long-term savings.</p>
                <p className="font-bold" style={{ color: '#f8b34b' }}>Best for: Maximum savings</p>
              </div>

              <div className="p-8 border-2 rounded-lg" style={{ borderColor: '#f8b34b' }}>
                <h3 className="text-2xl font-bold mb-4">Solar Loan</h3>
                <p className="text-gray-600 mb-4">Finance your system with low monthly payments.</p>
                <p className="font-bold" style={{ color: '#f8b34b' }}>Best for: Immediate ownership</p>
              </div>

              <div className="p-8 border-2 border-gray-200 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Lease</h3>
                <p className="text-gray-600 mb-4">Low upfront costs with predictable monthly payments.</p>
                <p className="font-bold" style={{ color: '#f8b34b' }}>Best for: Lower payment</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-black text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Go Solar?</h2>
            <p className="text-xl mb-8 text-gray-300">
              Get a free quote and find out how much you can save.
            </p>
            <button
              onClick={handleCtaClick}
              className="px-8 py-4 text-black font-bold text-lg rounded-lg hover:brightness-110 transition"
              style={{ backgroundColor: '#f8b34b' }}
            >
              Get Your Free Quote
            </button>
          </div>
        </section>

        <Footer />
      </div>

      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}