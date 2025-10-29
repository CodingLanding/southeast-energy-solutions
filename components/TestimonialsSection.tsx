'use client';

import { useState } from 'react';

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "John & Sarah M.",
      location: "Atlanta, GA",
      rating: 5,
      text: "Southeast Energy Solutions transformed our home! The installation was smooth, professional, and they saved us thousands on our energy bills. Couldn't be happier!",
      savings: "Saving $3,200/year"
    },
    {
      name: "David Chen",
      location: "Charlotte, NC",
      rating: 5,
      text: "Outstanding customer service from start to finish. Their team answered every question and the monitoring system is incredibly easy to use. Highly recommended!",
      savings: "Saving $2,800/year"
    },
    {
      name: "Maria & Carlos R.",
      location: "Miami, FL",
      rating: 5,
      text: "Best investment we've made for our home. The entire process was transparent, and the quality of work exceeded our expectations. Thank you!",
      savings: "Saving $3,500/year"
    },
    {
      name: "Robert Thompson",
      location: "Nashville, TN",
      rating: 5,
      text: "Professional, efficient, and honest. They provided a detailed analysis and never pressured us. The system is running perfectly and their support is excellent.",
      savings: "Saving $2,400/year"
    },
    {
      name: "Amanda K.",
      location: "Charleston, SC",
      rating: 5,
      text: "I was skeptical at first, but Southeast Energy made the entire process so easy. From the free quote to installation, everything was perfect. Absolutely worth it!",
      savings: "Saving $2,900/year"
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const testimonial = testimonials[currentTestimonial];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers saving money with solar energy
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="bg-gradient-to-br from-gold/5 to-gray-50 rounded-lg p-8 sm:p-12 border border-gold/20">
          {/* Testimonial Content */}
          <div className="text-center">
            {/* Rating */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-2xl sm:text-3xl text-gray-900 font-bold mb-6 leading-relaxed italic">
              "{testimonial.text}"
            </blockquote>

            {/* Author Info */}
            <div className="mb-6">
              <p className="text-lg font-semibold text-gray-900">{testimonial.name}</p>
              <p className="text-sm text-gray-600">{testimonial.location}</p>
              <p className="text-gold font-semibold mt-2">{testimonial.savings}</p>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full border-2 border-gray-300 hover:border-gold text-gray-600 hover:text-gold transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentTestimonial ? 'bg-gold w-6' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full border-2 border-gray-300 hover:border-gold text-gray-600 hover:text-gold transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Google Reviews Badge */}
          <div className="mt-12 pt-12 border-t border-gold/20 text-center">
            <p className="text-sm text-gray-600 mb-4">Trusted on Google Reviews</p>
            <div className="flex items-center justify-center gap-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-bold text-gray-900">4.9/5 (500+ reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}