import React from "react";
import FeatureCard from "./FeatureCard";

// Simple inline SVG icons (no external icon library needed).
const LeafIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-white">
    <path
      d="M5 20c8-1 13-6 14-14-8 1-13 6-14 14Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M5 20c2-4 5-7 9-9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const MedalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-white">
    <circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M9 13.5 7 21l5-2.5L17 21l-2-7.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TagIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-white">
    <path
      d="M20 12 12.5 19.5a2 2 0 0 1-2.8 0l-6.2-6.2a2 2 0 0 1 0-2.8L11 3h6a3 3 0 0 1 3 3v6Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="15" cy="8" r="1.5" fill="currentColor" />
  </svg>
);

const TruckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-white">
    <path
      d="M2 7h11v9H2z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M13 10h4l4 3.5V16h-8z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="6" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

const features = [
  {
    icon: <LeafIcon />,
    title: "Natural Flavors",
    description: "Made with real fruit extracts, no artificial aftertaste.",
  },
  {
    icon: <MedalIcon />,
    title: "Premium Quality",
    description: "Small-batch brewed and quality-checked every single time.",
  },
  {
    icon: <TagIcon />,
    title: "Affordable Price",
    description: "Great taste that never stretches your budget.",
  },
  {
    icon: <TruckIcon />,
    title: "Fast Delivery",
    description: "Chilled and delivered to your doorstep in record time.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="bg-fizz-dark/[0.03] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-fizz-orange font-bold uppercase tracking-wide text-sm">
            The FizzUp Difference
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-fizz-dark mt-2">
            Why Choose FizzUp
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
