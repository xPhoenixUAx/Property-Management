"use client";

import { useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
};

export function TestimonialCarousel({
  testimonials,
}: {
  testimonials: readonly Testimonial[];
}) {
  const [current, setCurrent] = useState(0);
  const testimonial = testimonials[current];

  function showPrevious() {
    setCurrent((index) => (index - 1 + testimonials.length) % testimonials.length);
  }

  function showNext() {
    setCurrent((index) => (index + 1) % testimonials.length);
  }

  return (
    <section className="testimonialSection" aria-labelledby="testimonial-title">
      <div className="testimonialIndex" aria-hidden="true">
        <span>{String(current + 1).padStart(2, "0")}</span>
        <span>{String(testimonials.length).padStart(2, "0")}</span>
      </div>
      <div className="testimonialQuoteMark" aria-hidden="true">
        “
      </div>
      <div className="testimonialContent" key={current} aria-live="polite">
        <p className="eyebrow">Owner Perspective</p>
        <blockquote id="testimonial-title">{testimonial.quote}</blockquote>
        <div className="testimonialAuthor">
          <strong>{testimonial.name}</strong>
          <span>{testimonial.role}</span>
        </div>
      </div>
      <div className="testimonialPortrait" key={`${current}-image`}>
        <img
          src={testimonial.image}
          alt={testimonial.imageAlt}
          width="533"
          height="800"
          loading="lazy"
        />
      </div>
      <div className="testimonialControls">
        <button type="button" onClick={showPrevious} aria-label="Previous testimonial">
          ←
        </button>
        <button type="button" onClick={showNext} aria-label="Next testimonial">
          →
        </button>
      </div>
    </section>
  );
}
