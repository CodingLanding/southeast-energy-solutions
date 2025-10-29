'use client';

import { useState, useEffect } from 'react';

interface StatProps {
  endValue: number;
  label: string;
  suffix: string;
}

function AnimatedCounter({ endValue, label, suffix }: StatProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let currentCount = 0;
    const increment = endValue / 50;
    const interval = setInterval(() => {
      currentCount += increment;
      if (currentCount >= endValue) {
        setCount(endValue);
        clearInterval(interval);
      } else {
        setCount(Math.floor(currentCount));
      }
    }, 30);
    return () => clearInterval(interval);
  }, [endValue]);

  return (
    <div className="text-center">
      <div className="text-5xl sm:text-6xl font-bold text-gold mb-2">
        {count}
        {suffix}
      </div>
      <p className="text-gray-600 text-lg">{label}</p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Empowering the Southeast
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our proven track record of excellence and customer satisfaction
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-6">
              <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v18m9-9H3" />
              </svg>
            </div>
            <AnimatedCounter endValue={5000} label="Installations Completed" suffix="+" />
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-6">
              <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <AnimatedCounter endValue={8} label="Active States Served" suffix="" />
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-6">
              <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <AnimatedCounter endValue={98} label="Inspections Passed First Attempt" suffix="%" />
          </div>
        </div>

        {/* Secondary Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-gold mb-1">$2.5M</div>
            <p className="text-gray-600">Total Savings Generated</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gold mb-1">4.9/5</div>
            <p className="text-gray-600">Average Rating</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gold mb-1">24/7</div>
            <p className="text-gray-600">Customer Support</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gold mb-1">0</div>
            <p className="text-gray-600">Hidden Fees Guarantee</p>
          </div>
        </div>
      </div>
    </section>
  );
}