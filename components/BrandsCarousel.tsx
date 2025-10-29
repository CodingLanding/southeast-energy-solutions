'use client';

import { useEffect, useState } from 'react';

export default function BrandsCarousel() {
  const [position, setPosition] = useState(0);

  const brands = [
    { name: 'Tesla', color: '#e82127' },
    { name: 'Enphase', color: '#0084D1' },
    { name: 'SolarEdge', color: '#F39200' },
    { name: 'LG Solar', color: '#000000' },
    { name: 'REC', color: '#003366' },
    { name: 'Victron', color: '#1F4788' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => (prev + 1) % (brands.length * 2));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gray-600 text-sm uppercase tracking-wider font-semibold">
            Trusted By Industry Leaders
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden bg-gray-50 rounded-lg">
          <div className="flex gap-16 py-8">
            {/* Original brands */}
            {brands.map((brand, index) => (
              <div
                key={`brand-${index}`}
                className="flex-shrink-0 w-40 h-24 flex items-center justify-center bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-center">
                  <div 
                    className="text-2xl font-bold mb-2"
                    style={{ color: brand.color }}
                  >
                    {brand.name.substring(0, 3).toUpperCase()}
                  </div>
                  <p className="text-xs text-gray-500">{brand.name}</p>
                </div>
              </div>
            ))}
            
            {/* Duplicate brands for seamless loop */}
            {brands.map((brand, index) => (
              <div
                key={`brand-dup-${index}`}
                className="flex-shrink-0 w-40 h-24 flex items-center justify-center bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-center">
                  <div 
                    className="text-2xl font-bold mb-2"
                    style={{ color: brand.color }}
                  >
                    {brand.name.substring(0, 3).toUpperCase()}
                  </div>
                  <p className="text-xs text-gray-500">{brand.name}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent pointer-events-none"/>
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none"/>
        </div>

        {/* Info Text */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            We partner with the world's leading solar and energy storage manufacturers
          </p>
        </div>
      </div>
    </section>
  );
}