"use client";

import { useRef, useState, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Contact() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 40, opacity: 0 });
  const formRef = useRef<HTMLFormElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    if (!gradientRef.current) return;

    gsap.to(gradientRef.current, {
      backgroundPosition: "100% 50%",
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-[var(--section-padding)] px-6 overflow-hidden"
    >
      {/* Animated background gradient */}
      <div
        ref={gradientRef}
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          background: "linear-gradient(120deg, #0f172a 0%, #1e1b4b 25%, #0f172a 50%, #1e3a5f 75%, #0f172a 100%)",
          backgroundSize: "200% 200%",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-[#050505]/80" />

      <div className="max-w-2xl mx-auto text-center">
        <p className="text-sm font-medium text-blue-400 uppercase tracking-widest mb-4">
          Contact
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-100 mb-4">
          Start a project
        </h2>
        <p className="text-zinc-400 text-lg mb-12">
          Tell us about your next digital product. We'll get back within 24 hours.
        </p>

        {submitted ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-12">
            <p className="text-xl text-zinc-300">
              Thanks for reaching out. We'll be in touch soon.
            </p>
          </div>
        ) : (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-6 text-left"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">
                Project details
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors resize-none"
                placeholder="Describe your project, goals, and timeline..."
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-10 py-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#050505] transition-colors duration-300"
            >
              Send message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
