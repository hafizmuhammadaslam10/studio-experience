"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";

type RevealOptions = {
  y?: number;
  opacity?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
};

export function useRevealOnMount<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const {
    y = 40,
    opacity = 0,
    duration = 0.9,
    delay = 0,
    stagger = 0,
    ease = "power3.out",
  } = options;

  useLayoutEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const children = el.querySelectorAll("[data-reveal]");
    const targets = children.length > 0 ? children : [el];

    gsap.fromTo(
      targets,
      { y, opacity },
      {
        y: 0,
        opacity: 1,
        duration,
        delay,
        stagger: stagger || 0,
        ease,
        overwrite: "auto",
      }
    );
  }, [y, opacity, duration, delay, stagger, ease]);

  return ref;
}
