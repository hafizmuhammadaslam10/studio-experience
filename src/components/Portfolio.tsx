"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const projects = [
  {
    id: 1,
    title: "Finance Dashboard",
    category: "Web Platform",
    color: "from-blue-500/20 to-cyan-500/10",
    tech: "Next.js · Real-time · Charts",
  },
  {
    id: 2,
    title: "Health SaaS",
    category: "SaaS",
    color: "from-emerald-500/20 to-teal-500/10",
    tech: "React · Node · PostgreSQL",
  },
  {
    id: 3,
    title: "AI Workflow Engine",
    category: "AI Integration",
    color: "from-violet-500/20 to-purple-500/10",
    tech: "LLM · Agents · API",
  },
  {
    id: 4,
    title: "E-commerce Platform",
    category: "Web Platform",
    color: "from-amber-500/20 to-orange-500/10",
    tech: "Next.js · Stripe · Search",
  },
  {
    id: 5,
    title: "Data Pipeline",
    category: "Cloud",
    color: "from-rose-500/20 to-pink-500/10",
    tech: "AWS · ETL · Monitoring",
  },
  {
    id: 6,
    title: "Design System",
    category: "Web Platform",
    color: "from-indigo-500/20 to-blue-500/10",
    tech: "React · Storybook · Tokens",
  },
];

export function Portfolio() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 40, opacity: 0 });
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll("[data-card]");
    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          end: "top 50%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="py-[var(--section-padding)] px-6"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-medium text-blue-400 uppercase tracking-widest mb-4">
          Work
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-100 mb-16">
          Selected projects
        </h2>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, i) => (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              data-card
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden hover:border-zinc-600 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <div className="relative p-8 min-h-[240px] flex flex-col justify-between">
                <span className="text-xs font-mono text-zinc-500">
                  {project.category}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-zinc-100 mt-2 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">
                    {project.tech}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-500 group-hover:text-blue-400 transition-colors">
                  View case study
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
