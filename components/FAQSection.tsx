'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How long does the installation process take?",
      answer: "Most residential installations are completed in 1-3 days, depending on system size and roof complexity. We'll provide a detailed timeline during your consultation. Commercial projects typically take 1-2 weeks."
    },
    {
      question: "What financing options are available?",
      answer: "We offer multiple financing solutions including cash purchase, solar loans, leases, and PPAs (Power Purchase Agreements). Most customers see positive cash flow within the first year. We'll help you find the best option for your financial situation."
    },
    {
      question: "What is your warranty coverage?",
      answer: "All systems include a 25-year manufacturer's warranty on panels and inverters, plus our 10-year workmanship warranty. We also offer extended warranties and monitoring coverage options."
    },
    {
      question: "How much can I save with solar?",
      answer: "Average savings range from $2,400-$3,500 per year, depending on your location, roof condition, and current energy usage. We'll provide a detailed savings estimate during your free consultation."
    },
    {
      question: "Will my system work during power outages?",
      answer: "Grid-tied systems won't work during outages for safety reasons. However, adding a battery backup system (like Tesla Powerwall) allows you to power essential appliances during outages."
    },
    {
      question: "Is maintenance required?",
      answer: "Solar systems require minimal maintenance—typically just occasional cleaning of panels. We include monitoring and maintenance in most of our packages to ensure optimal performance."
    },
    {
      question: "How do tax credits and incentives work?",
      answer: "The federal Investment Tax Credit (ITC) allows you to deduct 30% of installation costs from your federal taxes. Many states and municipalities offer additional incentives. We'll help you navigate all available rebates."
    },
    {
      question: "What happens if my roof needs replacement?",
      answer: "If your roof needs replacement before installation, we recommend doing that first. Our expert team will assess roof condition and advise you on the best timeline for your situation."
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Find answers to common questions about solar energy and our services
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden transition-all hover:shadow-md"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="text-left font-semibold text-gray-900 text-lg">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-gold flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </button>

              {/* Answer */}
              {openIndex === index && (
                <div className="px-6 py-4 bg-gradient-to-r from-gold/5 to-transparent border-t border-gray-200">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gold/10 rounded-lg p-8 border border-gold/20">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Have more questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Our solar experts are ready to help. Contact us for a free consultation.
          </p>
          <button className="px-8 py-3 bg-gold text-black font-bold rounded-lg hover:bg-yellow-500 transition-colors">
            Contact Our Team
          </button>
        </div>
      </div>
    </section>
  );
}