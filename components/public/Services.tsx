"use client";

import { useEffect, useRef } from "react";

interface Service {
  title: string;
  description: string;
  icon: string;
}

interface ServicesProps {
  services: Service[];
}

export default function Services({ services }: ServicesProps) {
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
      { threshold: 0.1 }
    );

    const children = sectionRef.current?.querySelectorAll(".card-animate");
    children?.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-card" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[128px]" />

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="card-animate opacity-0">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold uppercase tracking-wider text-accent-light mb-4">
              What We Do
            </span>
          </div>
          <h2
            className="card-animate opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ animationDelay: "0.1s" }}
          >
            Our <span className="gradient-text">Services</span>
          </h2>
          <p
            className="card-animate opacity-0 text-foreground/70 text-lg max-w-2xl mx-auto"
            style={{ animationDelay: "0.2s" }}
          >
            We offer professional services designed to help your business thrive with a touch of elegance and expertise.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-animate opacity-0 group"
              style={{ animationDelay: `${0.3 + index * 0.15}s` }}
            >
              <div className="relative h-full p-8 rounded-2xl glass hover:bg-white/[0.08] transition-all duration-500 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10">
                {/* Hover gradient border effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/0 via-primary/0 to-accent/0 group-hover:from-primary/20 group-hover:via-transparent group-hover:to-accent/20 transition-all duration-500 opacity-0 group-hover:opacity-100" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-500">
                    {service.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
