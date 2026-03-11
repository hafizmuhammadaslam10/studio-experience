"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import Link from "next/link";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const lineRefs = useRef<HTMLSpanElement[]>([]);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Layered background motion
      gsap.fromTo(
        bgRef.current,
        { scale: 1.1, opacity: 0.4 },
        {
          scale: 1,
          opacity: 0.6,
          duration: 2,
          ease: "power2.out",
        }
      );

      // Headline line-by-line reveal
      const lines = lineRefs.current.filter(Boolean);
      gsap.fromTo(
        lines,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          delay: 0.3,
          ease: "power3.out",
        }
      );

      // Subtext
      gsap.fromTo(
        subRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.9,
          ease: "power2.out",
        }
      );

      // CTA
      gsap.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 1.2,
          ease: "power2.out",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const setLineRef = (el: HTMLSpanElement | null, i: number) => {
    if (el) lineRefs.current[i] = el;
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Layered motion background */}
      <div
        ref={bgRef}
        className="absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-[#050505] to-[#050505]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/5 blur-[80px]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(63 63 70 / 0.4) 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1
          ref={headlineRef}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-balance"
        >
          <span className="block overflow-hidden">
            <span ref={(el) => setLineRef(el, 0)} className="block">
              We build
            </span>
          </span>
          <span className="block overflow-hidden">
            <span ref={(el) => setLineRef(el, 1)} className="block">
              digital platforms
            </span>
          </span>
          <span className="block overflow-hidden">
            <span ref={(el) => setLineRef(el, 2)} className="block">
              that scale.
            </span>
          </span>
        </h1>

        <p
          ref={subRef}
          className="mt-8 text-lg sm:text-xl text-zinc-400 max-w-xl mx-auto font-light"
        >
          A high-end software engineering studio. Complex systems, elegant
          solutions.
        </p>

        <div ref={ctaRef} className="mt-12 flex flex-wrap gap-4 justify-center">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-500 transition-colors duration-300"
          >
            Start a project
          </Link>
          <Link
            href="#work"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-zinc-600 text-zinc-300 font-medium hover:border-zinc-500 hover:text-white transition-colors duration-300"
          >
            View our work
          </Link>
        </div>
      </div>
    </section>
  );
}
