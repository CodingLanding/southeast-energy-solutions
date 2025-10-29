'use client';

import { useState } from 'react';

export default function PortfolioSection() {
  const [currentProject, setCurrentProject] = useState(0);

  const projects = [
    {
      title: "Modern Atlanta Residence",
      type: "Residential",
      location: "Atlanta, GA",
      savings: "$45,000",
      savingsPerYear: "$2,800/year",
      capacity: "8.5 kW",
      image: "🏠",
      description: "Complete rooftop installation with Tesla Powerwall"
    },
    {
      title: "Tech Startup Office",
      type: "Commercial",
      location: "Charlotte, NC",
      savings: "$120,000",
      savingsPerYear: "$9,200/year",
      capacity: "35 kW",
      image: "🏢",
      description: "Large-scale ground-mounted system with SolarEdge monitoring"
    },
    {
      title: "Nashville Luxury Retreat",
      type: "Residential",
      location: "Nashville, TN",
      savings: "$52,500",
      savingsPerYear: "$3,150/year",
      capacity: "9.5 kW",
      image: "🏡",
      description: "Premium installation with microinverters and battery backup"
    },
    {
      title: "Miami Industrial Facility",
      type: "Commercial",
      location: "Miami, FL",
      savings: "$185,000",
      savingsPerYear: "$14,500/year",
      capacity: "50 kW",
      image: "🏭",
      description: "Industrial-scale system with advanced monitoring and redundancy"
    },
    {
      title: "Charleston Historic Home",
      type: "Residential",
      location: "Charleston, SC",
      savings: "$38,000",
      savingsPerYear: "$2,400/year",
      capacity: "7.5 kW",
      image: "🏛️",
      description: "Aesthetically designed system respecting historical architecture"
    },
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const project = projects[currentProject];

  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Project Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real installations from happy customers across the Southeast
          </p>
        </div>

        {/* Slider Container */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Side */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 sm:p-12 flex items-center justify-center min-h-80 lg:min-h-full">
              <div className="text-center">
                <div className="text-9xl mb-6 animate-pulse">{project.image}</div>
                <p className="text-gold font-semibold">{project.type}</p>
              </div>
            </div>

            {/* Content Side */}
            <div className="p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="inline-block bg-gold/10 text-gold px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  {project.type}
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-6">{project.location}</p>
                <p className="text-gray-700 mb-8 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Stats */}
                <div className="grid grid-cols-3 gap-4 py-6 border-t border-b border-gray-200">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">System Size</p>
                    <p className="text-2xl font-bold text-gold">{project.capacity}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Annual Savings</p>
                    <p className="text-2xl font-bold text-gold">{project.savingsPerYear}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Savings</p>
                    <p className="text-2xl font-bold text-gold">{project.savings}</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8">
                <button
                  onClick={prevProject}
                  className="p-3 rounded-full border-2 border-gray-300 hover:border-gold text-gray-600 hover:text-gold transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <div className="flex gap-2">
                  {projects.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentProject(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentProject ? 'bg-gold w-8' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextProject}
                  className="p-3 rounded-full border-2 border-gray-300 hover:border-gold text-gray-600 hover:text-gold transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-gold text-gold font-bold rounded-lg hover:bg-gold/10 transition-colors">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}