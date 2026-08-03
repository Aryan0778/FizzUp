import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedDrinks from "./components/FeaturedDrinks";
import WhyChooseUs from "./components/WhyChooseUs";
import SummerOffer from "./components/SummerOffer";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

// Root component — assembles the full FizzUp landing page from
// reusable, single-purpose section components.
function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedDrinks />
      <WhyChooseUs />
      <SummerOffer />
      <Reviews />
      <Gallery />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
