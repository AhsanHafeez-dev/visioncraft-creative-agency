"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "VisionCraft completely transformed our digital presence. Their team understood our vision from day one and delivered beyond expectations. The increase in conversions was immediate.",
    author: "Jessica Torres",
    role: "CEO, Lumina Drinks",
    initials: "JT",
  },
  {
    quote:
      "Working with VisionCraft was a game-changer for our brand. Their strategic approach to web design resulted in a 40% increase in user engagement within the first month.",
    author: "David Kim",
    role: "Founder, NovaTech",
    initials: "DK",
  },
  {
    quote:
      "The team at VisionCraft doesn't just deliver designs — they deliver results. Our rebranding project was handled with incredible professionalism and creative flair.",
    author: "Amara Okafor",
    role: "Marketing Director, Bloom Cosmetics",
    initials: "AO",
  },
];

export default function Testimonials() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section className="relative py-24 sm:py-32 bg-gray-900 overflow-hidden" ref={ref}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-white/5" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <div
          className={`transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-3 mb-14">
            What Our{" "}
            <span className="text-gradient">Clients</span> Say
          </h2>
        </div>

        {/* Quote */}
        <div
          key={active}
          className={`transition-all duration-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <svg
            className="mx-auto mb-6 text-accent-500/30"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
          </svg>

          <blockquote className="text-xl sm:text-2xl text-gray-300 leading-relaxed font-light mb-10">
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
              {t.initials}
            </div>
            <div className="text-left">
              <div className="text-white font-semibold">{t.author}</div>
              <div className="text-gray-500 text-sm">{t.role}</div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === active
                  ? "bg-accent-500 w-8"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
