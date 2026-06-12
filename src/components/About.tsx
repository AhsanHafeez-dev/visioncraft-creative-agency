"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const team = [
  {
    name: "Alex Rivera",
    role: "Founder & Creative Director",
    image:
      "https://plus.unsplash.com/premium_photo-1658506671316-0b293df7c72b?w=400&auto=compress&cs=tinysrgb",
  },
  {
    name: "Sarah Chen",
    role: "Lead Designer",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=compress&cs=tinysrgb",
  },
  {
    name: "Marcus Johnson",
    role: "Tech Lead",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&auto=compress&cs=tinysrgb",
  },
  {
    name: "Emily Nakamura",
    role: "Strategy Director",
    image:
      "https://plus.unsplash.com/premium_photo-1661580574627-9211124e5c3f?w=400&auto=compress&cs=tinysrgb",
  },
];

const values = [
  { title: "Creativity First", desc: "We believe bold ideas change the world. Every pixel, every line of code is crafted with purpose." },
  { title: "Results Driven", desc: "Beautiful design is only half the story. We measure success by the real impact we create for our clients." },
  { title: "Radical Collaboration", desc: "The best work comes from diverse perspectives. We partner closely with our clients as true extensions of their team." },
];

export default function About() {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-gray-950" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-accent-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-20 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-widest">
            About Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-3 mb-5">
            The Team Behind{" "}
            <span className="text-gradient">the Magic</span>
          </h2>
          <p className="text-gray-400 text-lg">
            We are a diverse team of designers, developers, and strategists united by a
            shared passion for creating extraordinary digital experiences.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`group relative transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: visible ? `${i * 150}ms` : "0ms" }}
            >
              <div className="aspect-[3/4] relative rounded-2xl overflow-hidden mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h3 className="text-white font-bold text-lg">{member.name}</h3>
              <p className="text-gray-500 text-sm">{member.role}</p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div
          className={`grid sm:grid-cols-3 gap-8 transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {values.map((v, i) => (
            <div
              key={v.title}
              className="text-center p-8 rounded-2xl border border-gray-800 hover:border-accent-500/30 transition-all"
              style={{ transitionDelay: visible ? `${600 + i * 100}ms` : "0ms" }}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mx-auto mb-5">
                <span className="text-accent-400 font-bold text-lg">0{i + 1}</span>
              </div>
              <h3 className="text-white font-bold text-lg mb-3">{v.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
