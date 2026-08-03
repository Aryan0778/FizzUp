import React from "react";
import BubbleField from "./BubbleField";

// Large promotional banner section highlighting the summer offer.
const SummerOffer = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="relative overflow-hidden bg-fizz-gradient rounded-[2.5rem] px-8 py-16 text-center shadow-2xl">
        <BubbleField count={12} />
        <div className="absolute -top-10 -right-10 h-40 w-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 bg-white/10 rounded-full blur-2xl" />

        <div className="relative">
          <span className="inline-block bg-white/20 text-white font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            Summer Special
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white">
            Buy 2 Get 1 Free
          </h2>
          <p className="text-white/90 mt-4 max-w-lg mx-auto">
            Stock up on your favorite FizzUp flavors this summer. Limited-time
            offer on all six-packs, while supplies last.
          </p>
          <button className="mt-8 bg-white text-fizz-red font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 hover:bg-fizz-dark hover:text-white transition-all duration-300">
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default SummerOffer;
