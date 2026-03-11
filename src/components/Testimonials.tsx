"use client";

import { useRef, useState, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    id: 1,
    quote:
      "Studio delivered a platform that our team couldn't have built in-house. Clean architecture, on time, and they stayed as partners post-launch.",
    author: "Sarah Chen",
    role: "CTO, FinFlow",
  },
  {
    id: 2,
    quote:
      "The level of engineering rigor and attention to UX was exactly what we needed. Our users noticed the quality immediately.",
    author: "Marcus Webb",
    role: "Founder, HealthBase",
  },
  {
    id: 3,
    quote:
      "From discovery to deployment, the process was transparent and collaborative. We're already planning the next phase with them.",
    author: "Elena Rodriguez",
    role: "Product Lead, DataScope",
  },
];

export function Testimonials() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 40, opacity: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!contentRef.current) return;
    const el = contentRef.current;
    gsap.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-[var(--section-padding)] px-6"
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-sm font-medium text-blue-400 uppercase tracking-widest mb-4">
          Testimonials
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-100 mb-16">
          What clients say
        </h2>

        <div className="relative min-h-[280px]">
          <div key={activeIndex} ref={contentRef} className="relative">
            <blockquote className="text-2xl sm:text-3xl font-light text-zinc-300 leading-relaxed">
              &ldquo;{testimonials[activeIndex].quote}&rdquo;
            </blockquote>
            <footer className="mt-8">
              <p className="font-display font-semibold text-zinc-100">
                {testimonials[activeIndex].author}
              </p>
              <p className="text-sm text-zinc-500 mt-1">
                {testimonials[activeIndex].role}
              </p>
            </footer>
          </div>
        </div>

        <div className="flex gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-12 bg-blue-500"
                  : "w-2 bg-zinc-700 hover:bg-zinc-600"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
