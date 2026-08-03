import React from "react";

const Star = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
    <path d="M10 1.5 12.6 7 18.5 7.9 14.2 12 15.3 18 10 15 4.7 18 5.8 12 1.5 7.9 7.4 7 10 1.5Z" />
  </svg>
);

// Single testimonial card.
const ReviewCard = ({ name, photo, review }) => {
  return (
    <div className="bg-white rounded-3xl p-7 shadow-md hover:shadow-xl border border-fizz-dark/5 hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-4 mb-4">
        <img
          src={photo}
          alt={name}
          className="h-14 w-14 rounded-full object-cover ring-2 ring-fizz-orange/30"
        />
        <div>
          <p className="font-display font-bold text-fizz-dark">{name}</p>
          <div className="flex gap-0.5 text-fizz-yellow">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} />
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm text-fizz-dark/70 leading-relaxed">"{review}"</p>
    </div>
  );
};

export default ReviewCard;
