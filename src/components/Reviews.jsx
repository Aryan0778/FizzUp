import React from "react";
import ReviewCard from "./ReviewCard";

const reviews = [
  {
    name: "Aditi Sharma",
    photo: "https://picsum.photos/seed/fizzup-customer1/100/100",
    review:
      "Cola Blast is my new go-to. It's fizzy, bold, and doesn't feel overly sweet like other brands.",
  },
  {
    name: "Rohan Mehta",
    photo: "https://picsum.photos/seed/fizzup-customer2/100/100",
    review:
      "Mango Twist tastes like actual mangoes! Ordered a case for our office pantry and it's already gone.",
  },
  {
    name: "Sara Khan",
    photo: "https://picsum.photos/seed/fizzup-customer3/100/100",
    review:
      "Loved the Berry Punch at a friend's party. Refreshing, not too fizzy, and great packaging too.",
  },
];

const Reviews = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center max-w-xl mx-auto mb-14">
        <span className="text-fizz-orange font-bold uppercase tracking-wide text-sm">
          Testimonials
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-fizz-dark mt-2">
          What Our Customers Say
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <ReviewCard key={r.name} {...r} />
        ))}
      </div>
    </section>
  );
};

export default Reviews;
