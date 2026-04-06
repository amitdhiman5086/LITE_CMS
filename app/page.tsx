"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/public/Navbar";
import Hero from "@/components/public/Hero";
import About from "@/components/public/About";
import Services from "@/components/public/Services";
import Gallery from "@/components/public/Gallery";
import Contact from "@/components/public/Contact";
import MapSection from "@/components/public/MapSection";
import Footer from "@/components/public/Footer";

interface SiteContent {
  brand: { name: string; logo: string };
  hero: { title: string; subtitle: string; cta: string; backgroundImage: string };
  about: { title: string; text: string; image: string; stats: { number: string; label: string }[] };
  services: { title: string; description: string; icon: string }[];
  gallery: { imageUrl: string; caption: string }[];
  contact: { email: string; phone: string; address: string };
  map: { lat: number; lng: number };
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
          <div className="w-8 h-8 rounded-lg bg-white/30" />
        </div>
        <div className="h-4 w-48 skeleton mx-auto mb-3" />
        <div className="h-3 w-32 skeleton mx-auto" />
      </div>
    </div>
  );
}

export default function Home() {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch("/api/content");
        const data = await res.json();
        setContent(data);
      } catch (error) {
        console.error("Failed to load content:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  if (loading || !content) {
    return <LoadingSkeleton />;
  }

  return (
    <main className="flex-1">
      <Navbar brandName={content.brand.name} brandLogo={content.brand.logo} />
      <Hero
        title={content.hero.title}
        subtitle={content.hero.subtitle}
        cta={content.hero.cta}
        backgroundImage={content.hero.backgroundImage}
      />
      <About
        title={content.about.title}
        text={content.about.text}
        image={content.about.image}
        stats={content.about.stats}
      />
      <Services services={content.services} />
      <Gallery gallery={content.gallery} />
      <Contact
        email={content.contact.email}
        phone={content.contact.phone}
        address={content.contact.address}
      />
      <MapSection lat={content.map.lat} lng={content.map.lng} />
      <Footer brandName={content.brand.name} />
    </main>
  );
}
