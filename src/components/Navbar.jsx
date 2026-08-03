import React, { useState } from "react";

// Top navigation bar with logo, links, and a CTA button.
// Includes a simple mobile menu toggle (UI only, no routing).
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <span className="h-10 w-10 rounded-full bg-fizz-gradient flex items-center justify-center shadow-md group-hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-display font-bold text-lg">F</span>
          </span>
          <span className="font-display font-extrabold text-2xl text-fizz-dark tracking-tight">
            Fizz<span className="text-fizz-red">Up</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 font-semibold text-fizz-dark">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative pb-1 hover:text-fizz-red transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-0 after:bg-fizz-red after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA button (desktop) */}
        <a
          href="#products"
          className="hidden md:inline-block bg-fizz-gradient text-white font-bold px-6 py-2.5 rounded-full shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
        >
          Order Now
        </a>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-fizz-dark transition-transform duration-300 ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-fizz-dark transition-opacity duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-fizz-dark transition-transform duration-300 ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-72" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-4 px-6 pb-6 font-semibold text-fizz-dark">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block hover:text-fizz-red transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#products"
              onClick={() => setIsOpen(false)}
              className="inline-block w-full text-center bg-fizz-gradient text-white font-bold px-6 py-2.5 rounded-full shadow-md"
            >
              Order Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
