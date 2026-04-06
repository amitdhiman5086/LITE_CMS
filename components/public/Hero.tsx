"use client";

import { useEffect, useRef } from "react";

interface HeroProps {
  title: string;
  subtitle: string;
  cta: string;
  backgroundImage: string;
}

export default function Hero({ title, subtitle, cta, backgroundImage }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const children = heroRef.current?.querySelectorAll(".hero-animate");
    children?.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        {backgroundImage ? (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        ) : (
          <div className="absolute inset-0 bg-dark" />
        )}
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-transparent to-dark/40" />

        {/* Animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-float" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-[128px] animate-float"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-primary-light/10 rounded-full blur-[100px] animate-float"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div className="hero-animate opacity-0 mb-6">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary-light tracking-wide">
            ✨ Welcome to Excellence
          </span>
        </div>

        <h1
          className="hero-animate opacity-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="gradient-text">{title}</span>
        </h1>

        <p
          className="hero-animate opacity-0 text-lg sm:text-xl md:text-2xl text-foreground/80 max-w-3xl mx-auto mb-10 leading-relaxed font-medium"
          style={{ animationDelay: "0.4s" }}
        >
          {subtitle}
        </p>

        <div
          className="hero-animate opacity-0 flex flex-col sm:flex-row gap-4 justify-center"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#contact"
            className="btn-primary"
          >
            {cta}
          </a>
          <a
            href="#about"
            className="btn-secondary"
          >
            Learn More →
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-text/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
}
