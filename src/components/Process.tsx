"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsapContext } from "@/hooks/useGsapContext";

const steps = [
  { id: "discovery", label: "Discovery", desc: "Requirements, constraints, and success metrics." },
  { id: "strategy", label: "Strategy", desc: "Architecture and technical roadmap." },
  { id: "design", label: "Design", desc: "UX, UI, and system design." },
  { id: "development", label: "Development", desc: "Build, test, and integrate." },
  { id: "deployment", label: "Deployment", desc: "Launch, monitor, and iterate." },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGsapContext(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    const stepsEl = track.querySelectorAll("[data-step]");

    const getScrollDistance = () => {
      const sectionWidth = section.offsetWidth;
      const trackWidth = track.scrollWidth;
      return Math.max(0, trackWidth - sectionWidth + 96);
    };

    // Pin section and animate track horizontally
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${getScrollDistance()}`,
      pin: true,
      scrub: 1,
    });

    gsap.to(track, {
      x: () => -getScrollDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${getScrollDistance()}`,
        scrub: 1,
      },
    });

    // Step reveal on scroll
    stepsEl.forEach((el, i) => {
      const progressStart = i / stepsEl.length;
      const progressEnd = (i + 0.5) / stepsEl.length;

      gsap.fromTo(
        el,
        { opacity: 0.5, y: 20 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getScrollDistance() * 0.6}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );
    });
  });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="h-screen overflow-hidden"
    >
      <div className="h-full pt-[var(--section-padding)] px-6">
        <p className="text-sm font-medium text-blue-400 uppercase tracking-widest mb-4">
          Process
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-100 mb-16">
          How we work
        </h2>
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-[55%] overflow-visible">
        <div
          ref={trackRef}
          className="flex gap-6 pl-6 absolute left-0 top-0 bottom-0 items-end will-change-transform"
        >
          {steps.map((step, i) => (
            <div
              key={step.id}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              data-step
              className="w-[280px] sm:w-[320px] flex-shrink-0 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 hover:border-zinc-700 transition-colors"
            >
              <span className="text-xs font-mono text-blue-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-2xl font-semibold text-zinc-100 mt-2">
                {step.label}
              </h3>
              <p className="mt-3 text-zinc-500 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
          <div className="w-12 flex-shrink-0" aria-hidden />
        </div>
      </div>
    </section>
  );
}
