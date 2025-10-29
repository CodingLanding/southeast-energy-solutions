'use client';

export default function AwardsSection() {
  const awards = [
    {
      title: "Best Solar Provider 2024",
      issuer: "Southeast Energy Council",
      icon: "🏆",
      year: "2024"
    },
    {
      title: "Certified Installer",
      issuer: "North American Board of Certified Energy",
      icon: "✓",
      year: "2024"
    },
    {
      title: "Customer Choice Award",
      issuer: "Solar Energy International",
      icon: "⭐",
      year: "2023"
    },
    {
      title: "EPA Partner Program",
      issuer: "Environmental Protection Agency",
      icon: "🌱",
      year: "2024"
    },
    {
      title: "Top Rated Business",
      issuer: "Better Business Bureau",
      icon: "A+",
      year: "2024"
    },
    {
      title: "Clean Energy Certified",
      issuer: "American Clean Power Association",
      icon: "⚡",
      year: "2023"
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Awards & Certifications
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Recognized leaders in solar excellence and customer service
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((award, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg border border-gold/20 hover:border-gold/50 transition-all hover:shadow-lg"
            >
              <div className="text-4xl mb-4">{award.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {award.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4">{award.issuer}</p>
              <p className="text-xs text-gold font-semibold">{award.year}</p>
            </div>
          ))}
        </div>

        {/* Verification Text */}
        <div className="mt-16 bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
          <p className="text-gray-700 mb-4">
            All certifications and licenses are verified and maintained to ensure the highest standards of service quality and safety.
          </p>
          <a href="#" className="text-gold font-semibold hover:text-yellow-600">
            View all certifications →
          </a>
        </div>
      </div>
    </section>
  );
}