'use client';

import Navigation from '@/components/Navigation';
import { Footer } from '@/components/CTAandFooter';
import { useState } from 'react';
import LeadFormModal from '@/components/LeadFormModal';

export default function AboutPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCtaClick = () => {
    setIsModalOpen(true);
  };

  const teamMembers = [
    {
      name: "John Richardson",
      title: "Founder & CEO",
      bio: "15+ years in renewable energy with a passion for sustainable solutions",
      image: "👨‍💼",
    },
    {
      name: "Sarah Martinez",
      title: "Chief Technology Officer",
      bio: "Expert in solar system design and optimization with 12 years of experience",
      image: "👩‍💼",
    },
    {
      name: "Michael Chen",
      title: "Operations Manager",
      bio: "Ensures every installation meets our high standards of quality",
      image: "👨‍💼",
    },
    {
      name: "Jessica Thompson",
      title: "Customer Success Director",
      bio: "Dedicated to providing exceptional support for every client",
      image: "👩‍💼",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navigation onCtaClick={handleCtaClick} />
      
      <div className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold mb-6" style={{ color: '#f8b34b' }}>
              About Southeast Energy Solutions
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl">
              Leading the Southeast toward a sustainable energy future with innovative solar solutions since 2014.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-4xl font-bold mb-6" style={{ color: '#f8b34b' }}>
                  Our Mission
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                  To empower Southeast families and businesses with affordable, reliable, and sustainable solar energy solutions that reduce costs and environmental impact.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                  We believe that clean energy should be accessible to everyone. Our mission drives us to provide exceptional service, cutting-edge technology, and long-term partnerships with every customer.
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-bold mb-6" style={{ color: '#f8b34b' }}>
                  Our Vision
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                  To be the most trusted solar energy provider in the Southeast, transforming how the region sources and uses energy.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                  We envision a future where solar energy is the primary power source for homes and businesses across the Southeast, creating a healthier environment and stronger communities for generations to come.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Core Values</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>✓</div>
                <h3 className="text-2xl font-bold mb-4">Integrity</h3>
                <p className="text-gray-600">
                  We operate with transparency and honesty in all our dealings, putting customer interests first.
                </p>
              </div>

              <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>⚡</div>
                <h3 className="text-2xl font-bold mb-4">Excellence</h3>
                <p className="text-gray-600">
                  We deliver superior quality in every project, from installation to ongoing support.
                </p>
              </div>

              <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>🌍</div>
                <h3 className="text-2xl font-bold mb-4">Sustainability</h3>
                <p className="text-gray-600">
                  We're committed to reducing carbon footprints and protecting our planet for future generations.
                </p>
              </div>

              <div className="p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4" style={{ color: '#f8b34b' }}>🤝</div>
                <h3 className="text-2xl font-bold mb-4">Community</h3>
                <p className="text-gray-600">
                  We build lasting relationships with customers, partners, and the communities we serve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8" style={{ color: '#f8b34b' }}>
              Our Story
            </h2>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Southeast Energy Solutions was founded in 2014 by a group of renewable energy enthusiasts who saw tremendous potential in solar energy across the Southeast. What started as a small team of four has grown into a trusted regional leader.
              </p>

              <p>
                Over the past decade, we've installed over 5,000 solar systems, generating millions of dollars in savings for our customers while preventing thousands of tons of CO2 emissions. Our success is built on a foundation of technical expertise, customer-centric service, and genuine commitment to sustainability.
              </p>

              <p>
                Today, we operate across 8 states in the Southeast, employ over 100 certified installers and technicians, and maintain an industry-leading customer satisfaction rating of 4.9 out of 5 stars. But our greatest achievement is the positive impact we've had on our customers' lives and our environment.
              </p>

              <p>
                As we look to the future, we remain committed to making solar energy more accessible, affordable, and attractive to every home and business in the Southeast. We're not just installing solar panels—we're building a sustainable energy future, one installation at a time.
              </p>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Key Achievements</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2" style={{ color: '#f8b34b' }}>5,000+</div>
                <p className="text-gray-600 text-lg">Systems Installed</p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold mb-2" style={{ color: '#f8b34b' }}>$75M+</div>
                <p className="text-gray-600 text-lg">Customer Savings</p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold mb-2" style={{ color: '#f8b34b' }}>100K+</div>
                <p className="text-gray-600 text-lg">Tons CO2 Prevented</p>
              </div>

              <div className="text-center">
                <div className="text-5xl font-bold mb-2" style={{ color: '#f8b34b' }}>4.9/5</div>
                <p className="text-gray-600 text-lg">Customer Rating</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Members */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-4 text-center">Meet Our Team</h2>
            <p className="text-gray-600 text-center mb-12 text-lg">
              Dedicated professionals committed to your solar success
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden">
                  {/* Avatar */}
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-40 flex items-center justify-center">
                    <div className="text-8xl">{member.image}</div>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="font-semibold mb-3" style={{ color: '#f8b34b' }}>
                      {member.title}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-black text-white text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Join Our Solar Community?</h2>
            <p className="text-xl mb-8 text-gray-300">
              Let's help you harness the power of the sun and start saving today.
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