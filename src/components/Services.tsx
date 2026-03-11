"use client";

import { useRef, useState, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    id: "web",
    title: "Web Platforms",
    description:
      "Enterprise-grade web applications with scalable architecture, real-time capabilities, and seamless UX.",
    detail:
      "From content-heavy sites to data-intensive dashboards, we deliver performant, maintainable platforms.",
  },
  {
    id: "saas",
    title: "SaaS Products",
    description:
      "End-to-end SaaS development: subscription flows, multi-tenancy, analytics, and growth infrastructure.",
    detail:
      "Built for iteration. Launch fast, scale with confidence, and evolve based on real usage.",
  },
  {
    id: "ai",
    title: "AI Integration",
    description:
      "Integrate LLMs, agents, and ML pipelines into your product. From prototypes to production systems.",
    detail:
      "We design AI features that feel native—reliable, fast, and aligned with your product goals.",
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    description:
      "Design, migrate, and operate cloud-native systems. Security, observability, and cost efficiency built in.",
    detail:
      "Infrastructure as code, CI/CD, and SRE practices so your systems stay reliable as they grow.",
  },
];

export function Services() {
  const sectionRef = useScrollReveal<HTMLElement>({ y: 50, opacity: 0 });
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    services.forEach((service, i) => {
      const panel = panelRefs.current[i];
      if (!panel) return;
      const content = panel.querySelector<HTMLElement>("[data-panel-content]");
      const desc = panel.querySelector<HTMLElement>("[data-panel-desc]");
      if (!content) return;
      const isExpanded = expandedId === service.id;
      gsap.to(content, {
        height: isExpanded ? "auto" : 0,
        opacity: isExpanded ? 1 : 0,
        duration: 0.35,
        ease: "power2.out",
        overwrite: true,
      });
      if (desc) {
        gsap.to(desc, {
          y: isExpanded ? 0 : 10,
          opacity: isExpanded ? 1 : 0,
          duration: 0.25,
          delay: isExpanded ? 0.1 : 0,
          ease: "power2.out",
        });
      }
    });
  }, [expandedId]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-[var(--section-padding)] px-6"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-sm font-medium text-blue-400 uppercase tracking-widest mb-4">
          Services
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-100 mb-20">
          What we build
        </h2>

        <div className="space-y-3">
          {services.map((service, i) => (
            <div
              key={service.id}
              ref={(el) => {
                panelRefs.current[i] = el;
              }}
              onMouseEnter={() => setExpandedId(service.id)}
              onMouseLeave={() => setExpandedId(null)}
              className="group relative rounded-2xl border border-zinc-800/80 bg-zinc-900/40 overflow-hidden transition-colors hover:border-zinc-700 hover:bg-zinc-900/60"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 sm:p-8 cursor-pointer">
                <div className="flex-1">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-zinc-100">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-zinc-400 text-sm sm:text-base max-w-xl">
                    {service.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-zinc-500 group-hover:text-blue-400 transition-colors">
                  <span className="text-sm font-medium">
                    {expandedId === service.id ? "Collapse" : "Learn more"}
                  </span>
                  <span
                    className={`inline-block transition-transform duration-300 ${
                      expandedId === service.id ? "rotate-180" : ""
                    }`}
                  >
                    ↓
                  </span>
                </div>
              </div>

              <div data-panel-content className="overflow-hidden" style={{ height: 0 }}>
                <div
                  data-panel-desc
                  className="border-t border-zinc-800 px-6 sm:px-8 py-5 bg-zinc-950/50"
                >
                  <p className="text-zinc-500 text-sm max-w-2xl">
                    {service.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
