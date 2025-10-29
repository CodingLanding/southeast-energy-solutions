'use client';

import Navigation from '@/components/Navigation';
import { Footer } from '@/components/CTAandFooter';
import { useState } from 'react';
import LeadFormModal from '@/components/LeadFormModal';

export default function TeslaPage() {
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
              Tesla Power Roof
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mb-8">
              The future of residential roofing. Combine solar energy generation with premium durability and stunning modern aesthetics.
            </p>
            <button
              onClick={handleCtaClick}
              className="px-8 py-3 text-black font-bold rounded-lg hover:brightness-110 transition"
              style={{ backgroundColor: '#f8b34b' }}
            >
              Get Quote
            </button>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Why Tesla Power Roof?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>🏠</div>
                <h3 className="text-2xl font-bold mb-4">Beautiful Design</h3>
                <p className="text-gray-600">
                  Premium glass tiles that look stunning from the street. No ugly panels or visible wiring. Your roof becomes an architectural feature.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>🛡️</div>
                <h3 className="text-2xl font-bold mb-4">Superior Durability</h3>
                <p className="text-gray-600">
                  Tempered glass designed to withstand extreme weather. Tested against hail, wind, and temperature fluctuations for 25+ years.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>⚡</div>
                <h3 className="text-2xl font-bold mb-4">Maximum Efficiency</h3>
                <p className="text-gray-600">
                  Integrated solar cells generate power while protecting your home. Advanced cell design maximizes energy production year-round.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>🔋</div>
                <h3 className="text-2xl font-bold mb-4">Energy Independence</h3>
                <p className="text-gray-600">
                  Pair with Tesla Powerwall for complete home energy management. Store energy for use at night or during outages.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Specs */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Technical Specifications</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-6" style={{ color: '#f8b34b' }}>Durability</h3>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start gap-3">
                    <span style={{ color: '#f8b34b' }}>✓</span>
                    <span><strong>Material:</strong> Tempered glass tiles with solar cells</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span style={{ color: '#f8b34b' }}>✓</span>
                    <span><strong>Warranty:</strong> 25-year durability warranty</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span style={{ color: '#f8b34b' }}>✓</span>
                    <span><strong>Hail Rating:</strong> Class 4 impact resistant</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span style={{ color: '#f8b34b' }}>✓</span>
                    <span><strong>Fire Rating:</strong> Class A fire rated</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6" style={{ color: '#f8b34b' }}>Performance</h3>
                <ul className="space-y-4 text-gray-600">
                  <li className="flex items-start gap-3">
                    <span style={{ color: '#f8b34b' }}>✓</span>
                    <span><strong>Efficiency:</strong> Up to 20% energy conversion</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span style={{ color: '#f8b34b' }}>✓</span>
                    <span><strong>Weight:</strong> Lighter than traditional roofing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span style={{ color: '#f8b34b' }}>✓</span>
                    <span><strong>Lifespan:</strong> 40+ years typical</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span style={{ color: '#f8b34b' }}>✓</span>
                    <span><strong>Monitoring:</strong> Real-time app tracking</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Tesla Power Roof vs Traditional Solar</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-4 text-left">Feature</th>
                    <th className="border border-gray-300 p-4 text-left">Tesla Power Roof</th>
                    <th className="border border-gray-300 p-4 text-left">Traditional Solar</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-4 font-bold">Aesthetics</td>
                    <td className="border border-gray-300 p-4">Premium glass tiles</td>
                    <td className="border border-gray-300 p-4">Visible panels</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-4 font-bold">Installation</td>
                    <td className="border border-gray-300 p-4">Complete roof replacement</td>
                    <td className="border border-gray-300 p-4">Retrofit on existing roof</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-4 font-bold">Durability</td>
                    <td className="border border-gray-300 p-4">Serves as actual roof</td>
                    <td className="border border-gray-300 p-4">Requires roof underneath</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-4 font-bold">Lifespan</td>
                    <td className="border border-gray-300 p-4">40+ years</td>
                    <td className="border border-gray-300 p-4">25-30 years</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-4 font-bold">Cost</td>
                    <td className="border border-gray-300 p-4">Premium investment</td>
                    <td className="border border-gray-300 p-4">Lower upfront cost</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-black text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Experience the Future of Roofing</h2>
            <p className="text-xl mb-8 text-gray-300">
              Schedule a consultation to see if Tesla Power Roof is right for your home.
            </p>
            <button
              onClick={handleCtaClick}
              className="px-8 py-4 text-black font-bold text-lg rounded-lg hover:brightness-110 transition"
              style={{ backgroundColor: '#f8b34b' }}
            >
              Get Consultation
            </button>
          </div>
        </section>

        <Footer />
      </div>

      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}