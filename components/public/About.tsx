"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import { Stat } from "@/lib/types";

interface AboutProps {
  title: string;
  text: string;
  image: string;
  stats: Stat[];
}

export default function About({ title, text, image, stats }: AboutProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 },
    );

    const children = sectionRef.current?.querySelectorAll(".stagger-animate");
    children?.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section-padding bg-dark relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[128px]" />

      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="stagger-animate relative order-2 md:order-1 opacity-0">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Decorative border */}
              <div className="absolute -inset-4 rounded-3xl gradient-bg opacity-20 blur-sm" />
              <div className="relative rounded-3xl overflow-hidden glass flex items-center justify-center h-full">
                {image ? (
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-dark-card">
                    <span className="text-6xl">🏢</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <div
              className="stagger-animate opacity-0"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold uppercase tracking-wider text-primary-light mb-4">
                About Us
              </span>
            </div>

            <h2
              className="stagger-animate text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 opacity-0"
              style={{ animationDelay: "0.2s" }}
            >
              <span className="gradient-text">{title}</span>
            </h2>

            <div
              className="stagger-animate opacity-0 text-muted-text text-lg leading-relaxed space-y-4"
              style={{ animationDelay: "0.3s" }}
            >
              {text.split("\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Stats */}
            {stats && stats.length > 0 && (
              <div
                className="stagger-animate opacity-0 grid grid-cols-3 gap-6 mt-10"
                style={{ animationDelay: "0.4s" }}
              >
                {stats.map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="text-2xl sm:text-3xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                    <div className="text-sm text-foreground opacity-70 mt-1 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
