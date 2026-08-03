import React from "react";

const galleryImages = [
  { seed: "fizzup-gallery1", alt: "FizzUp cans on ice" },
  { seed: "fizzup-gallery2", alt: "FizzUp poolside refreshment" },
  { seed: "fizzup-gallery3", alt: "FizzUp can close-up" },
  { seed: "fizzup-gallery4", alt: "FizzUp drinks lineup" },
  { seed: "fizzup-gallery5", alt: "FizzUp with citrus garnish" },
  { seed: "fizzup-gallery6", alt: "FizzUp summer picnic" },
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
                src={`https://picsum.photos/seed/${img.seed}/500/500`}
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
