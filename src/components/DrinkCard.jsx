import React from "react";

// Single product card used in the Featured Drinks grid.
const DrinkCard = ({ name, description, price, image, accent }) => {
  return (
    <div className="group bg-white rounded-3xl p-5 shadow-md hover:shadow-2xl border border-fizz-dark/5 hover:-translate-y-2 transition-all duration-300">
      {/* Image */}
      <div
        className={`relative rounded-2xl overflow-hidden mb-4 ${accent} p-6 flex justify-center`}
      >
        <img
          src={image}
          alt={name}
          className="h-40 w-auto object-cover rounded-xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500"
        />
      </div>

      {/* Info */}
      <h3 className="font-display font-bold text-xl text-fizz-dark">{name}</h3>
      <p className="text-sm text-fizz-dark/60 mt-1 min-h-[2.5rem]">{description}</p>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-display font-extrabold text-lg text-fizz-red">
          {price}
        </span>
        <button className="bg-fizz-dark text-white text-sm font-bold px-5 py-2 rounded-full hover:bg-fizz-red transition-colors duration-300">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default DrinkCard;
