"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapContext(callback: (context: gsap.Context) => void) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!scopeRef.current) return;
    const ctx = gsap.context(callback, scopeRef);
    return () => ctx.revert();
  }, [callback]);

  return scopeRef;
}
