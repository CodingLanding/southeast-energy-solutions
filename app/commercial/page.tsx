'use client';

import Navigation from '@/components/Navigation';
import { Footer } from '@/components/CTAandFooter';
import { useState } from 'react';
import LeadFormModal from '@/components/LeadFormModal';

export default function CommercialPage() {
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
              Commercial Solar Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mb-8">
              Reduce operating costs and maximize ROI with enterprise-grade solar systems designed for businesses.
            </p>
            <button
              onClick={handleCtaClick}
              className="px-8 py-3 text-black font-bold rounded-lg hover:brightness-110 transition"
              style={{ backgroundColor: '#f8b34b' }}
            >
              Get Consultation
            </button>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Business Benefits of Solar</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>📊</div>
                <h3 className="text-2xl font-bold mb-4">Strong ROI</h3>
                <p className="text-gray-600">
                  Average payback period of 5-7 years with 25+ years of energy savings. Generate 10-15% annual returns on investment.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>📈</div>
                <h3 className="text-2xl font-bold mb-4">Operational Savings</h3>
                <p className="text-gray-600">
                  Predictable energy costs protected from utility rate increases. Reduce monthly utility bills by 40-70%.
                </p>
              </div>

              <div className="p-8 bg-gray-50 rounded-lg">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>🏆</div>
                <h3 className="text-2xl font-bold mb-4">Enhanced Brand</h3>
                <p className="text-gray-600">
                  Demonstrate corporate sustainability. Attract eco-conscious customers and investors with green initiatives.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* System Sizes */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Scalable Solutions</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-white rounded-lg shadow">
                <h3 className="text-2xl font-bold mb-4" style={{ color: '#f8b34b' }}>Small Business</h3>
                <p className="text-gray-600 mb-4">10-25 kW systems</p>
                <ul className="space-y-2 text-gray-600 mb-6">
                  <li>✓ Roof or ground-mounted</li>
                  <li>✓ 1-2 day installation</li>
                  <li>✓ $20,000-$50,000 savings/year</li>
                </ul>
              </div>

              <div className="p-8 bg-white rounded-lg shadow border-2" style={{ borderColor: '#f8b34b' }}>
                <h3 className="text-2xl font-bold mb-4" style={{ color: '#f8b34b' }}>Mid-Size Business</h3>
                <p className="text-gray-600 mb-4">25-100 kW systems</p>
                <ul className="space-y-2 text-gray-600 mb-6">
                  <li>✓ Optimal ground-mounted setup</li>
                  <li>✓ Advanced monitoring</li>
                  <li>✓ $75,000-$150,000 savings/year</li>
                </ul>
              </div>

              <div className="p-8 bg-white rounded-lg shadow">
                <h3 className="text-2xl font-bold mb-4" style={{ color: '#f8b34b' }}>Enterprise</h3>
                <p className="text-gray-600 mb-4">100+ kW systems</p>
                <ul className="space-y-2 text-gray-600 mb-6">
                  <li>✓ Custom design & engineering</li>
                  <li>✓ Battery storage options</li>
                  <li>✓ $200,000+ savings/year</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Case Study */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Case Study</h2>
            
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-12 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Atlanta Tech Manufacturing</h3>
                  <p className="text-gray-600 mb-6">
                    This manufacturing facility installed a 50 kW solar system designed to meet 70% of their annual energy needs.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Annual Savings</p>
                      <p className="text-3xl font-bold" style={{ color: '#f8b34b' }}>$42,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Payback Period</p>
                      <p className="text-3xl font-bold" style={{ color: '#f8b34b' }}>5.8 years</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">25-Year Savings</p>
                      <p className="text-3xl font-bold" style={{ color: '#f8b34b' }}>$1,050,000</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="text-6xl" style={{ color: '#f8b34b' }}>⚡</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-black text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Schedule Your Business Consultation</h2>
            <p className="text-xl mb-8 text-gray-300">
              Our commercial solar experts will analyze your facility and create a custom proposal.
            </p>
            <button
              onClick={handleCtaClick}
              className="px-8 py-4 text-black font-bold text-lg rounded-lg hover:brightness-110 transition"
              style={{ backgroundColor: '#f8b34b' }}
            >
              Request Consultation
            </button>
          </div>
        </section>

        <Footer />
      </div>

      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}