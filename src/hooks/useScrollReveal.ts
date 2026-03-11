"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  y?: number;
  opacity?: number;
  duration?: number;
  delay?: number;
  start?: string;
  end?: string;
  scrub?: boolean | number;
};

export function useScrollReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const {
    y = 60,
    opacity = 0,
    duration = 0.8,
    delay = 0,
    start = "top 85%",
    end = "top 20%",
    scrub = false,
  } = options;

  useLayoutEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    gsap.fromTo(
      el,
      { y, opacity },
      {
        y: 0,
        opacity: 1,
        duration: scrub ? 0 : duration,
        delay: scrub ? 0 : delay,
        scrollTrigger: {
          trigger: el,
          start,
          end,
          scrub: scrub === true ? 1 : scrub,
          toggleActions: scrub ? "play none none reverse" : "play none none none",
        },
      }
    );
  }, [y, opacity, duration, delay, start, end, scrub]);

  return ref;
}
