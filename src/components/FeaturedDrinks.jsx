import React from "react";
import DrinkCard from "./DrinkCard";

// Static product data for the six FizzUp flavors.
const drinks = [
  {
    name: "Cola Blast",
    description: "Classic cola with an extra fizzy punch.",
    price: "₹40",
    image: "https://picsum.photos/seed/fizzup-cola/300/300",
    accent: "bg-red-50",
  },
  {
    name: "Orange Spark",
    description: "Zesty orange bursting with citrus energy.",
    price: "₹40",
    image: "https://picsum.photos/seed/fizzup-orange/300/300",
    accent: "bg-orange-50",
  },
  {
    name: "Lemon Lime",
    description: "Crisp lemon-lime blend, light and refreshing.",
    price: "₹35",
    image: "https://picsum.photos/seed/fizzup-lemonlime/300/300",
    accent: "bg-yellow-50",
  },
  {
    name: "Berry Punch",
    description: "Mixed berries with a bold, fruity finish.",
    price: "₹45",
    image: "https://picsum.photos/seed/fizzup-berry/300/300",
    accent: "bg-red-50",
  },
  {
    name: "Mango Twist",
    description: "Sweet mango pulp meets a fizzy twist.",
    price: "₹45",
    image: "https://picsum.photos/seed/fizzup-mango/300/300",
    accent: "bg-orange-50",
  },
  {
    name: "Energy Rush",
    description: "A bold, high-energy formula for busy days.",
    price: "₹50",
    image: "https://picsum.photos/seed/fizzup-energy/300/300",
    accent: "bg-yellow-50",
  },
];

const FeaturedDrinks = () => {
  return (
    <section id="products" className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-xl mx-auto mb-14">
        <span className="text-fizz-orange font-bold uppercase tracking-wide text-sm">
          Our Lineup
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-fizz-dark mt-2">
          Featured Drinks
        </h2>
        <p className="text-fizz-dark/60 mt-3">
          Six bold flavors, one unmistakable fizz. Pick your favorite or try
          them all.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {drinks.map((drink) => (
          <DrinkCard key={drink.name} {...drink} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedDrinks;
