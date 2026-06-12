"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Lumina Drinks",
    category: "Branding & Packaging",
    image:
      "https://images.pexels.com/photos/831475/pexels-photo-831475.jpeg?auto=compress&cs=tinysrgb&w=800",
    gradient: "from-blue-600/20 to-cyan-600/20",
  },
  {
    title: "Terra Homes",
    category: "Web Design & Development",
    image:
      "https://images.pexels.com/photos/29884349/pexels-photo-29884349.jpeg?auto=compress&cs=tinysrgb&w=800",
    gradient: "from-emerald-600/20 to-green-600/20",
  },
  {
    title: "NovaTech",
    category: "Digital Strategy",
    image:
      "https://images.pexels.com/photos/33987617/pexels-photo-33987617.jpeg?auto=compress&cs=tinysrgb&w=800",
    gradient: "from-purple-600/20 to-pink-600/20",
  },
  {
    title: "Bloom Cosmetics",
    category: "UI/UX & Brand Identity",
    image:
      "https://images.pexels.com/photos/3778776/pexels-photo-3778776.jpeg?auto=compress&cs=tinysrgb&w=800",
    gradient: "from-rose-600/20 to-pink-600/20",
  },
  {
    title: "Arctic Chill",
    category: "Content Creation",
    image:
      "https://images.pexels.com/photos/9059563/pexels-photo-9059563.jpeg?auto=compress&cs=tinysrgb&w=800",
    gradient: "from-sky-600/20 to-blue-600/20",
  },
  {
    title: "Velocity Sports",
    category: "Web App & Strategy",
    image:
      "https://images.pexels.com/photos/28374850/pexels-photo-28374850.jpeg?auto=compress&cs=tinysrgb&w=800",
    gradient: "from-orange-600/20 to-red-600/20",
  },
];

export default function Portfolio() {
  const [visible, setVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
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

  const filters = ["All", "Branding", "Web Design", "Strategy"];

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-accent-600 font-semibold text-sm uppercase tracking-widest">
            Our Work
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mt-3 mb-5">
            Featured{" "}
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-600 text-lg">
            A selection of our finest work — each project tells a unique story of
            creativity, strategy, and impact.
          </p>
        </div>

        {/* Filters */}
        <div
          className={`flex justify-center gap-3 mb-12 transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === f
                  ? "bg-gray-900 text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group relative rounded-2xl overflow-hidden bg-gray-100 cursor-pointer transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: visible ? `${i * 100}ms` : "0ms",
              }}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-white/70 text-xs font-medium uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-white text-xl font-bold mt-1">{project.title}</h3>
              </div>

              {/* Always visible title (bottom) */}
              <div className="p-5 group-hover:opacity-0 transition-opacity duration-300">
                <span className="text-gray-500 text-xs font-medium uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-gray-900 text-lg font-bold mt-0.5">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <button className="px-8 py-4 rounded-full text-base font-semibold border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
