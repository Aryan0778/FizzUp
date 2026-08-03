import React from "react";
import BubbleField from "./BubbleField";

// Hero / landing banner section.
const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-fizz-gradient-soft pt-16 pb-24 md:pt-20 md:pb-32"
    >
      {/* Decorative blurred color blobs */}
      <div className="absolute -top-24 -left-24 h-72 w-72 bg-fizz-red/30 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute top-1/3 -right-20 h-80 w-80 bg-fizz-orange/30 rounded-full blur-3xl animate-float-slower" />
      <div className="absolute bottom-0 left-1/4 h-64 w-64 bg-fizz-yellow/40 rounded-full blur-3xl animate-float-slow" />

      {/* Rising bubbles motif */}
      <BubbleField count={14} />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
        {/* Left: copy + CTAs */}
        <div className="text-center md:text-left">
          <span className="inline-block bg-white/70 text-fizz-red font-bold text-sm px-4 py-1.5 rounded-full shadow-sm mb-5">
            100% Natural Fizz, Zero Compromise
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight text-fizz-dark">
            Refresh Your Day with{" "}
            <span className="bg-fizz-gradient bg-clip-text text-transparent">
              Every Sip!
            </span>
          </h1>
          <p className="mt-6 text-lg text-fizz-dark/70 max-w-md mx-auto md:mx-0">
            FizzUp blends bold fruit flavors with a crisp, fizzy kick — the
            perfect companion for game nights, road trips, and everything in
            between.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <a
              href="#products"
              className="bg-fizz-gradient text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              Explore Drinks
            </a>
            <a
              href="#about"
              className="bg-white text-fizz-dark font-bold px-8 py-3.5 rounded-full border-2 border-fizz-dark/10 hover:border-fizz-orange hover:text-fizz-orange transition-all duration-300"
            >
              Learn More
            </a>
          </div>

          {/* Quick trust stats */}
          <div className="mt-10 flex justify-center md:justify-start gap-8">
            <div>
              <p className="font-display font-extrabold text-2xl text-fizz-dark">6+</p>
              <p className="text-sm text-fizz-dark/60">Bold Flavors</p>
            </div>
            <div>
              <p className="font-display font-extrabold text-2xl text-fizz-dark">50k+</p>
              <p className="text-sm text-fizz-dark/60">Happy Sippers</p>
            </div>
            <div>
              <p className="font-display font-extrabold text-2xl text-fizz-dark">4.8★</p>
              <p className="text-sm text-fizz-dark/60">Avg. Rating</p>
            </div>
          </div>
        </div>

        {/* Right: hero product image */}
        <div className="relative flex justify-center">
          <div className="absolute h-72 w-72 sm:h-96 sm:w-96 bg-white/50 rounded-full blur-2xl" />
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/001/739/151/small/refreshing-cocktails-by-the-ocean-free-photo.jpg"
            alt="FizzUp soft drink can"
            className="relative w-56 sm:w-72 md:w-80 rounded-[2.5rem] shadow-2xl rotate-3 hover:rotate-0 hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
