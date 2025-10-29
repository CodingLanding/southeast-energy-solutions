'use client';

interface HeroSectionProps {
  onCtaClick: () => void;
}

export default function HeroSection({ onCtaClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      {/* Background Image/Video Placeholder */}
      <div className="absolute inset-0 bg-cover bg-center opacity-30" 
        style={{
          backgroundImage: 'url(data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"%3E%3Crect fill="%23000" width="1200" height="600"/%3E%3C/svg%3E)'
        }}
      />

      {/* Solar Panel Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 600">
          <defs>
            <pattern id="solar-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <rect x="10" y="10" width="80" height="80" fill="none" stroke="#f8b34b" strokeWidth="2"/>
              <line x1="10" y1="50" x2="90" y2="50" stroke="#f8b34b" strokeWidth="1" opacity="0.5"/>
              <line x1="50" y1="10" x2="50" y2="90" stroke="#f8b34b" strokeWidth="1" opacity="0.5"/>
            </pattern>
          </defs>
          <rect width="1200" height="600" fill="url(#solar-pattern)"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Power Your Home with
            <span className="block mt-2" style={{ color: '#f8b34b' }}>Solar Energy</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of Southeast homeowners saving money with clean, renewable solar power. Get a free quote in minutes.
          </p>

          {/* Trust Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#f8b34b' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>10+ Years Experience</span>
            </div>
            <div className="hidden sm:flex text-gray-600">•</div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#f8b34b' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>Certified Installers</span>
            </div>
            <div className="hidden sm:flex text-gray-600">•</div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" style={{ color: '#f8b34b' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>25-Year Warranty</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onCtaClick}
              className="px-8 py-4 text-black font-bold text-lg rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:brightness-110"
              style={{ backgroundColor: '#f8b34b' }}
            >
              Get Your Free Quote
            </button>
            <button
              className="px-8 py-4 font-bold text-lg rounded-lg transition-all duration-300"
              style={{ borderColor: '#f8b34b', color: '#f8b34b', borderWidth: '2px' }}
            >
              Learn More
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6" style={{ color: '#f8b34b' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}