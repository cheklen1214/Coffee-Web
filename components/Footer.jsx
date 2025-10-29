import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-amber-950 via-amber-900 to-amber-800 text-amber-100 overflow-hidden shadow-[0_-4px_20px_rgba(0,0,0,0.6)]">
      {/* Decorative 3D Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,191,105,0.1)_0%,transparent_70%)] pointer-events-none"></div>

      {/* Floating Light Effect */}
      {/* <div className="absolute -top-10 left-1/2 w-64 h-64 bg-amber-500 opacity-10 blur-3xl rounded-full -translate-x-1/2 animate-pulse"></div> */}

      {/* Main Footer Content */}
      <div className="relative container mx-auto px-6 py-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Column */}
          <div className="transform transition-all ">
            <Link
              to="/"
              className="text-4xl font-extrabold text-amber-50 flex items-center mb-4 drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform"
            >
              <span className="mr-2 text-5xl">☕</span>
              2Coffee
            </Link>
            <p className="text-amber-200 mb-6 leading-relaxed">
              Brewing love since 2010 — enjoy rich blends, cozy vibes, and the perfect cup every time.
            </p>

            {/* Follow Us Section */}
            <div>
              <h3 className="text-lg font-semibold text-amber-50 mb-3 border-b border-amber-700 pb-1">
                Follow Us
              </h3>
              <div className="flex space-x-4">
                {[
                  { name: "Facebook", icon: "", link: "https://facebook.com" },
                  { name: "Twitter", icon: "", link: "https://twitter.com" },
                  { name: "Instagram", icon: "", link: "https://instagram.com" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center space-x-2 bg-amber-800 hover:bg-amber-700 text-amber-50 px-3 py-2 rounded-lg shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),0_4px_10px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_12px_rgba(255,193,7,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <span className="text-xl group-hover:scale-125 transition-transform">{item.icon}</span>
                    <span className="text-sm font-medium">{item.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="transform transition-all">
            <h3 className="text-lg font-semibold text-amber-50 mb-4 border-b border-amber-700 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { to: "/", text: "Home", icon: "🏠" },
                { to: "/menu", text: "Menu", icon: "📋" },
                { to: "/about", text: "About Us", icon: "ℹ️" },
                { to: "/contact", text: "Contact", icon: "📞" },
              ].map((link, i) => (
                <li key={i}>
                  <Link
                    to={link.to}
                    className="text-amber-200 hover:text-amber-50 flex items-center transition-transform duration-300 hover:translate-x-1"
                  >
                    <span className="mr-2">{link.icon}</span>
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="transform transition-all ">
            <h3 className="text-lg font-semibold text-amber-50 mb-4 border-b border-amber-700 pb-2">
              Contact Info
            </h3>
            <ul className="space-y-3 text-amber-200">
              <li className="flex items-start">
                <span className="mr-3 mt-1 text-amber-300">📍</span>
                <div>
                  <p>123 Coffee Street</p>
                  <p>Brew City, BC 12345</p>
                </div>
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-amber-300">📞</span>
                <a href="tel:+85501154657896" className="hover:text-amber-50 transition">
                  (+855) 011 54 65 78 96
                </a>
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-amber-300">✉️</span>
                <a href="mailto:hello@coffeeshop.com" className="hover:text-amber-50 transition">
                  hello@coffeeshop.com
                </a>
              </li>
              <li className="flex items-start">
                <span className="mr-3 mt-1 text-amber-300">🕒</span>
                <div>
                  <p>Mon–Fri: 6 AM – 9 PM</p>
                  <p>Sat–Sun: 6 AM – 10 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="transform transition-all">
            <h3 className="text-lg font-semibold text-amber-50 mb-4 border-b border-amber-700 pb-2">
              Stay Updated
            </h3>
            <p className="text-amber-200 mb-4">
              Subscribe to our newsletter for exclusive offers & coffee tips!
            </p>

            <div className="flex flex-col space-y-3 mb-6">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 rounded-lg bg-amber-800 border border-amber-700 text-amber-50 placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-inner"
              />
              <button className="bg-amber-600 hover:bg-amber-500 text-amber-50 font-semibold py-2 px-4 rounded-lg shadow-[0_4px_12px_rgba(255,193,7,0.4)] transition-transform ">
                Subscribe
              </button>
            </div>

            <p className="text-amber-200 mb-3">Get our app:</p>
            <div className="flex space-x-3">
              <button className="flex-1 bg-amber-800 hover:bg-amber-700 py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.1),0_2px_6px_rgba(0,0,0,0.4)]  transition-all">
                <span className="mr-2"></span> App Store
              </button>
              <button className="flex-1 bg-amber-800 hover:bg-amber-700 py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,0.1),0_2px_6px_rgba(0,0,0,0.4)] transition-all">
                <span className="mr-2"></span> Play Store
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-amber-800 relative z-10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-amber-300 text-sm">© {currentYear} CoffeeShop. All rights reserved.</p>

          <div className="flex flex-wrap justify-center space-x-6 text-sm text-amber-300">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Sitemap"].map((item, i) => (
              <a key={i} href="#" className="hover:text-amber-50 transition">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-amber-600 hover:bg-amber-500 text-amber-50 rounded-full shadow-[0_4px_15px_rgba(255,193,7,0.4)] hover:shadow-[0_6px_20px_rgba(255,193,7,0.6)] flex items-center justify-center transition-transform hover:-translate-y-[3px] z-50"
        aria-label="Back to top"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
