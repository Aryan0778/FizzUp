import React from "react";

const galleryImages = [
  { seed: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTajhYDkVhDwN_wRY1BBe_cnj1OcO2F_nq7aua3dqeG5_FmoosJiqcRstW1&s=10", alt: "FizzUp cans on ice" },
  { seed: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0HFncMoaWV0KMs05KFltkiuHOTl7iZf57mOGifmotOA73yz8yZnPGoFMJ&s=10", alt: "FizzUp poolside refreshment" },
  { seed: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNKJzgi5-bIzwomXRU5Wf_fqHmYCQy8IxMLUbWUAb1dQ&s", alt: "FizzUp can close-up" },
  { seed: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkVstnzmZPB1vPjnNP6YlCIqhYRrbRDDJ14KD184kt56QEjQ-TU_y63oPs&s=10", alt: "FizzUp drinks lineup" },
  { seed: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBk5c1AmQ8ZZp3tipxI4z9aXWTqNxIP919oy5_SoYFKK1vw0V56TzvvAxI&s=10", alt: "FizzUp with citrus garnish" },
  { seed: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcKp89Ga-V7IoPjthNO7fkCG4lnGs47JEddKfvs0Ch-omxlQJpDPY50fA&s=10", alt: "FizzUp summer picnic" },
];

// Responsive image grid showcasing the brand lifestyle.
const Gallery = () => {
  return (
    <section className="bg-fizz-dark/[0.03] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-fizz-orange font-bold uppercase tracking-wide text-sm">
            Gallery
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-fizz-dark mt-2">
            FizzUp in the Wild
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
          {galleryImages.map((img) => (
            <div
              key={img.seed}
              className="overflow-hidden rounded-2xl shadow-md group"
            >
              <img
                src={`${img.seed}`}
                alt={img.alt}
                className="w-full h-40 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
