"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface GalleryItem {
  imageUrl: string;
  caption: string;
}

interface GalleryProps {
  gallery: GalleryItem[];
}

export default function Gallery({ gallery }: GalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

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

    const children = sectionRef.current?.querySelectorAll(".gallery-animate");
    children?.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  if (!gallery || gallery.length === 0) return null;

  return (
    <>
      <section id="gallery" className="section-padding bg-dark relative">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px]" />
        </div>

        <div ref={sectionRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="gallery-animate opacity-0">
              <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold uppercase tracking-wider text-primary-light mb-4">
                Our Work
              </span>
            </div>
            <h2
              className="gallery-animate opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ animationDelay: "0.1s" }}
            >
              Photo <span className="gradient-text">Gallery</span>
            </h2>
            <p
              className="gallery-animate opacity-0 text-foreground/70 text-lg max-w-2xl mx-auto font-medium"
              style={{ animationDelay: "0.2s" }}
            >
              Browse through our portfolio of recent projects and accomplishments.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {gallery.map((item, index) => (
              <div
                key={index}
                className="gallery-animate opacity-0 group cursor-pointer"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.caption || `Gallery image ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-accent/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    {item.caption && (
                      <p className="text-foreground text-sm font-bold">{item.caption}</p>
                    )}
                  </div>
                  {/* Border glow */}
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-primary/40 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-dark/90 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            ✕
          </button>
          <div
            className="relative max-w-4xl w-full max-h-[85vh] animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh] rounded-2xl overflow-hidden glass-light shadow-2xl">
              <Image
                src={selectedImage.imageUrl}
                alt={selectedImage.caption || "Gallery image"}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            {selectedImage.caption && (
              <p className="text-center text-foreground text-xl mt-6 font-bold">
                {selectedImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
