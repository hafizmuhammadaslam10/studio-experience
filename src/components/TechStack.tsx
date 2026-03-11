"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const clusters = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "GSAP"],
    color: "text-cyan-400",
    lineColor: "stroke-cyan-500/40",
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "Python", "PostgreSQL", "Redis", "GraphQL"],
    color: "text-emerald-400",
    lineColor: "stroke-emerald-500/40",
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD"],
    color: "text-violet-400",
    lineColor: "stroke-violet-500/40",
  },
];

export function TechStack() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 40, opacity: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    if (!containerRef.current || !svgRef.current) return;

    const lines = svgRef.current.querySelectorAll("[data-line]");
    const nodes = containerRef.current.querySelectorAll("[data-node]");

    gsap.fromTo(
      lines,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );

    gsap.fromTo(
      nodes,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.05,
        delay: 0.2,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tech"
      className="py-[var(--section-padding)] px-6"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-sm font-medium text-blue-400 uppercase tracking-widest mb-4">
          Stack
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-100 mb-20">
          Technology we use
        </h2>

        <div
          ref={containerRef}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8"
        >
          {/* Decorative connecting lines (SVG) */}
          <svg
            ref={svgRef}
            className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
            aria-hidden
          >
            <line
              data-line
              x1="33%"
              y1="50%"
              x2="50%"
              y2="50%"
              className="stroke-zinc-700/50 stroke-[1] origin-left"
              style={{ strokeDasharray: 4, strokeDashoffset: 0 }}
            />
            <line
              data-line
              x1="50%"
              y1="50%"
              x2="67%"
              y2="50%"
              className="stroke-zinc-700/50 stroke-[1] origin-left"
            />
          </svg>

          {clusters.map((cluster) => (
            <div
              key={cluster.id}
              className="relative rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 hover:border-zinc-700 transition-colors"
            >
              <h3
                className={`font-display text-lg font-semibold ${cluster.color} mb-6`}
              >
                {cluster.label}
              </h3>
              <ul className="flex flex-wrap gap-3">
                {cluster.items.map((item) => (
                  <li key={item}>
                    <span
                      data-node
                      className="inline-block px-4 py-2 rounded-lg bg-zinc-800/80 text-zinc-300 text-sm font-medium border border-zinc-700/50"
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
