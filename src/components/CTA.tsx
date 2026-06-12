"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function CTA() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-full blur-3xl" />

      <div
        className={`relative max-w-3xl mx-auto px-6 text-center transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.15]">
          Ready to{" "}
          <span className="text-gradient">Elevate</span>{" "}
          Your Brand?
        </h2>
        <p className="text-gray-400 text-lg sm:text-xl max-w-xl mx-auto mb-10">
          Let&apos;s collaborate and create something extraordinary together.
          Your vision, our expertise — the perfect combination.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#contact"
            className="px-10 py-4 rounded-full text-base font-semibold bg-accent-500 hover:bg-accent-600 text-white transition-all shadow-xl shadow-accent-500/30 hover:shadow-accent-500/50 hover:-translate-y-0.5"
          >
            Start Your Project
          </Link>
          <Link
            href="#portfolio"
            className="px-10 py-4 rounded-full text-base font-semibold border border-white/20 text-white/80 hover:bg-white/5 transition-all"
          >
            See Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
