"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";

export function Header() {
  const ref = useRef<HTMLHeaderElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(ref.current, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" });
  }, []);

  return (
    <header
      ref={ref}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#050505]/90 backdrop-blur-md border-b border-zinc-800/50" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display font-semibold text-lg text-zinc-100">
          Studio
        </Link>
        <nav className="flex items-center gap-8">
          <Link href="#services" className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
            Services
          </Link>
          <Link href="#process" className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
            Process
          </Link>
          <Link href="#work" className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
            Work
          </Link>
          <Link href="#contact" className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
