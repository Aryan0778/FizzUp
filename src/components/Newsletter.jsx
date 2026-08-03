import React, { useState } from "react";

// Newsletter signup — UI only, no submission logic wired up.
const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend — this is a UI-only demo.
  };

  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-20 text-center">
      <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-fizz-dark">
        Never Miss a Drop
      </h2>
      <p className="text-fizz-dark/60 mt-3 max-w-md mx-auto">
        Subscribe for new flavor launches, offers, and FizzUp news straight to
        your inbox.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-1 px-5 py-3.5 rounded-full border-2 border-fizz-dark/10 focus:border-fizz-orange focus:outline-none transition-colors duration-300"
        />
        <button
          type="submit"
          className="bg-fizz-gradient text-white font-bold px-8 py-3.5 rounded-full shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
