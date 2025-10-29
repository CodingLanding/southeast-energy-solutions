'use client';

interface FinalCTAProps {
  onCtaClick: () => void;
}

export function FinalCTASection({ onCtaClick }: FinalCTAProps) {
  return (
    <section className="bg-gradient-to-r from-gray-900 to-black py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Start Saving With Solar Today
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Join thousands of Southeast families generating their own clean energy and saving thousands on electricity costs.
        </p>
        <button
          onClick={onCtaClick}
          className="px-8 py-4 bg-gold text-black font-bold text-lg rounded-lg hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Get Your Free Quote Now
        </button>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Southeast Energy Solutions</h3>
            <p className="text-gray-400 mb-4">
              Leading provider of residential and commercial solar energy solutions across the Southeast.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gold hover:text-yellow-500">Facebook</a>
              <a href="#" className="text-gold hover:text-yellow-500">Twitter</a>
              <a href="#" className="text-gold hover:text-yellow-500">LinkedIn</a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-gold transition">Residential Solar</a></li>
              <li><a href="#" className="hover:text-gold transition">Commercial Solar</a></li>
              <li><a href="#" className="hover:text-gold transition">Tesla Power Roof</a></li>
              <li><a href="#" className="hover:text-gold transition">Battery Storage</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-gold transition">About Us</a></li>
              <li><a href="#" className="hover:text-gold transition">Blog</a></li>
              <li><a href="#" className="hover:text-gold transition">Careers</a></li>
              <li><a href="#" className="hover:text-gold transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <p className="font-semibold text-white">Phone</p>
                <a href="tel:1-800-SOLAR-SE" className="hover:text-gold transition">1-800-SOLAR-SE</a>
              </li>
              <li>
                <p className="font-semibold text-white">Email</p>
                <a href="mailto:info@seenergy.com" className="hover:text-gold transition">info@seenergy.com</a>
              </li>
              <li>
                <p className="font-semibold text-white">Hours</p>
                <p>Mon-Fri: 8AM-6PM EST</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 py-8 mb-8">
          {/* Certifications */}
          <div className="text-center mb-8">
            <p className="text-gray-400 mb-4">Certified & Licensed</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <span>NABCEP Certified</span>
              <span>•</span>
              <span>EPA Partner</span>
              <span>•</span>
              <span>A+ BBB Rating</span>
              <span>•</span>
              <span>Licensed in 8 States</span>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2024 Southeast Energy Solutions. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold transition">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition">Terms of Service</a>
            <a href="#" className="hover:text-gold transition">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}