"use client";

import { useEffect, useRef } from "react";

interface MapSectionProps {
  lat: number;
  lng: number;
}

export default function MapSection({ lat, lng }: MapSectionProps) {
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

    const children = sectionRef.current?.querySelectorAll(".map-animate");
    children?.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  // OpenStreetMap embed URL (no API key needed)
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.01}%2C${lng + 0.01}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;
  const googleMapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

  return (
    <section className="section-padding bg-dark relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[128px]" />

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="map-animate opacity-0">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold uppercase tracking-wider text-primary-light mb-4">
              Find Us
            </span>
          </div>
          <h2
            className="map-animate opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ animationDelay: "0.1s" }}
          >
            Our <span className="gradient-text">Location</span>
          </h2>
        </div>

        {/* Map */}
        <div
          className="map-animate opacity-0 relative rounded-2xl overflow-hidden glass"
          style={{ animationDelay: "0.2s" }}
        >
          <iframe
            src={osmUrl}
            width="100%"
            height="450"
            className="w-full border-0 rounded-2xl"
            style={{ filter: "invert(90%) hue-rotate(180deg) brightness(1.1) contrast(1.1)" }}
            loading="lazy"
            title="Business Location"
          />

          {/* Google Maps redirect button */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-6 right-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white gradient-bg hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
