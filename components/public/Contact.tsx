"use client";

import { useEffect, useRef } from "react";

interface ContactProps {
  email: string;
  phone: string;
  address: string;
}

export default function Contact({ email, phone, address }: ContactProps) {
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

    const children = sectionRef.current?.querySelectorAll(".contact-animate");
    children?.forEach((child) => observer.observe(child));

    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    {
      icon: "📧",
      label: "Email",
      value: email,
      href: `mailto:${email}`,
    },
    {
      icon: "📞",
      label: "Phone",
      value: phone,
      href: `tel:${phone}`,
    },
    {
      icon: "📍",
      label: "Address",
      value: address,
      href: `https://www.google.com/maps/search/${encodeURIComponent(address)}`,
    },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 bg-dark-card" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[128px]" />

      <div ref={sectionRef} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="contact-animate opacity-0">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-semibold uppercase tracking-wider text-accent-light mb-4">
              Get In Touch
            </span>
          </div>
          <h2
            className="contact-animate opacity-0 text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ animationDelay: "0.1s" }}
          >
            Contact <span className="gradient-text">Us</span>
          </h2>
          <p
            className="contact-animate opacity-0 text-foreground text-lg max-w-2xl mx-auto opacity-70"
            style={{ animationDelay: "0.2s" }}
          >
            Have a question or want to work together? We&apos;d love to hear from you.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {contactInfo.map((info, index) => (
            <a
              key={info.label}
              href={info.href}
              target={info.label === "Address" ? "_blank" : undefined}
              rel={info.label === "Address" ? "noopener noreferrer" : undefined}
              className="contact-animate opacity-0 group"
              style={{ animationDelay: `${0.3 + index * 0.15}s` }}
            >
              <div className="p-8 rounded-2xl glass text-center hover:bg-white/[0.08] transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/10 h-full">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  {info.icon}
                </div>
                <h3 className="font-bold text-foreground mb-2">{info.label}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed break-all font-medium">
                  {info.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
