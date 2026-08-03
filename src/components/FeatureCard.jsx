import React from "react";

// Small card used in the "Why Choose FizzUp" grid.
const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="group bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-xl border border-fizz-dark/5 hover:-translate-y-2 transition-all duration-300">
      <div className="mx-auto h-16 w-16 rounded-2xl bg-fizz-gradient flex items-center justify-center mb-5 group-hover:rotate-6 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="font-display font-bold text-lg text-fizz-dark">{title}</h3>
      <p className="text-sm text-fizz-dark/60 mt-2">{description}</p>
    </div>
  );
};

export default FeatureCard;
