import React from "react";
import DrinkCard from "./DrinkCard";

// Static product data for the six FizzUp flavors.
const drinks = [
  {
    name: "Cola Blast",
    description: "Classic cola with an extra fizzy punch.",
    price: "₹40",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQspNZ2Tk2EKsVqpDWbzie2yBQ9wciDQu88U6slNzvctYPhzKmCij9z6xB-DGS7018&s=10&ec=121902058",
    accent: "bg-red-50",
  },
  {
    name: "Orange Spark",
    description: "Zesty orange bursting with citrus energy.",
    price: "₹40",
    image: "https://www.bbassets.com/media/uploads/p/l/100401175_9-fanta-soft-drink-orange-flavoured.jpg",
    accent: "bg-orange-50",
  },
  {
    name: "Lemon Lime",
    description: "Crisp lemon-lime blend, light and refreshing.",
    price: "₹35",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsOKxrc8bFWVGY-1nfbstmOCOtgwOS29Ta6O06w17fIO-9OrkdqnKfY5dl&s=10",
    accent: "bg-yellow-50",
  },
  {
    name: "Berry Punch",
    description: "Mixed berries with a bold, fruity finish.",
    price: "₹45",
    image: "https://tiimg.tistatic.com/fp/1/007/981/330-ml-caffeine-free-with-blue-berry-flavor-carbonated-fanta-cold-drink-933.jpg",
    accent: "bg-red-50",
  },
  {
    name: "Mango Twist",
    description: "Sweet mango pulp meets a fizzy twist.",
    price: "₹45",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwpcSamHH470ElBRKkLWwbrWkZBuRx0NrgwnrHgMWE_A&s",
    accent: "bg-orange-50",
  },
  {
    name: "Energy Rush",
    description: "A bold, high-energy formula for busy days.",
    price: "₹50",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfvAVE0nFXcL-JSA2SNuZ9rwWs4lCFw64edutTKjsdAA&s",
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
