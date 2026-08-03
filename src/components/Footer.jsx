import React from "react";

// Simple inline social icons (no external icon library required).
const socialIcons = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M21 5.5c-.7.3-1.4.5-2.2.6a3.7 3.7 0 0 0 1.6-2 7.4 7.4 0 0 1-2.4.9 3.7 3.7 0 0 0-6.3 3.4A10.5 10.5 0 0 1 4 4.7a3.7 3.7 0 0 0 1.1 5 3.6 3.6 0 0 1-1.7-.5v.1a3.7 3.7 0 0 0 3 3.6 3.7 3.7 0 0 1-1.7.1 3.7 3.7 0 0 0 3.5 2.6A7.5 7.5 0 0 1 3 17a10.5 10.5 0 0 0 5.7 1.7c6.8 0 10.6-5.7 10.6-10.6v-.5c.7-.5 1.3-1.2 1.7-2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const quickLinks = ["Home", "Products", "About", "Contact"];

const Footer = () => {
  return (
    <footer className="bg-fizz-dark text-white/80">
      <div className="max-w-7xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo + tagline */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-9 w-9 rounded-full bg-fizz-gradient flex items-center justify-center">
              <span className="text-white font-display font-bold">F</span>
            </span>
            <span className="font-display font-extrabold text-xl text-white">
              FizzUp
            </span>
          </div>
          <p className="text-sm">
            Bold flavors. Real fizz. Refresh your day, one sip at a time.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="hover:text-fizz-yellow transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-display font-bold text-white mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>hello@fizzup.com</li>
            <li>+91 98765 43210</li>
            <li>Agra, Uttar Pradesh, India</li>
          </ul>
        </div>

        {/* Social icons */}
        <div>
          <h4 className="font-display font-bold text-white mb-4">Follow Us</h4>
          <div className="flex gap-3">
            {Object.entries(socialIcons).map(([name, icon]) => (
              <a
                key={name}
                href="#home"
                aria-label={name}
                className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-fizz-gradient hover:-translate-y-1 transition-all duration-300"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} FizzUp. All rights reserved. Made for demo purposes only.
      </div>
    </footer>
  );
};

export default Footer;
