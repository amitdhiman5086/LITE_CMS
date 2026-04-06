"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { SiteContent, Section } from "@/lib/types";

// Import Editor Components
import BrandEditor from "@/components/admin/editors/BrandEditor";
import HeroEditor from "@/components/admin/editors/HeroEditor";
import AboutEditor from "@/components/admin/editors/AboutEditor";
import ServicesEditor from "@/components/admin/editors/ServicesEditor";
import GalleryEditor from "@/components/admin/editors/GalleryEditor";
import ContactEditor from "@/components/admin/editors/ContactEditor";
import MapEditor from "@/components/admin/editors/MapEditor";

// ─── Sidebar Nav Items ──────────────────────────────────
const navItems: { id: Section; label: string; icon: string }[] = [
  { id: "brand", label: "Brand", icon: "🏷️" },
  { id: "hero", label: "Hero", icon: "🎯" },
  { id: "about", label: "About", icon: "📝" },
  { id: "services", label: "Services", icon: "⚡" },
  { id: "gallery", label: "Gallery", icon: "🖼️" },
  { id: "contact", label: "Contact", icon: "📧" },
  { id: "map", label: "Map", icon: "🗺️" },
];

// ─── Toast Component ────────────────────────────────────
function Toast({
  message,
  type,
  onClose,
}: {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 px-6 py-3 rounded-xl shadow-2xl text-sm font-medium text-white animate-fade-in-up ${
        type === "success"
          ? "bg-green-500/90 backdrop-blur"
          : "bg-red-500/90 backdrop-blur"
      }`}
    >
      {message}
    </div>
  );
}

// ─── Main Admin Dashboard ───────────────────────────────
export default function AdminDashboard() {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState<Section>("brand");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch content
  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch("/api/content");
        const data = await res.json();
        setContent(data);
      } catch {
        setToast({ message: "Failed to load content", type: "error" });
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  // Save content
  const saveContent = useCallback(async (data: Partial<SiteContent>) => {
    setSaving(true);
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to save");
      }

      const result = await res.json();
      setContent(result.data);
      setToast({ message: "Changes saved successfully!", type: "success" });
    } catch (err) {
      setToast({
        message: err instanceof Error ? err.message : "Failed to save",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  }, []);

  // Logout
  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  if (loading || !content) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-dark/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-dark-card border-r border-dark-border flex flex-col z-50 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="p-6 border-b border-dark-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white font-bold">
              ⚙️
            </div>
            <div>
              <h2 className="text-foreground font-bold">Light CMS</h2>
              <p className="text-xs text-foreground/60 font-medium">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                activeSection === item.id
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "text-foreground/70 hover:text-foreground hover:bg-primary/5"
              }`}
            >
              <span className={`text-lg transition-transform ${activeSection === item.id ? "scale-110" : ""}`}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-dark-border space-y-2">
          <a
            href="/"
            target="_blank"
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold text-foreground/70 hover:text-primary hover:bg-primary/5 transition-all"
          >
            🌐 View Website
          </a>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold text-red-500 hover:bg-red-500/10 transition-all"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass border-b border-dark-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <div>
              <h1 className="text-lg font-bold text-foreground capitalize">
                {navItems.find((n) => n.id === activeSection)?.icon}{" "}
                {navItems.find((n) => n.id === activeSection)?.label} Settings
              </h1>
              <p className="text-xs font-bold text-foreground/40">
                Edit your website content
              </p>
            </div>
          </div>

          {saving && (
            <div className="flex items-center gap-2 text-sm text-primary-light">
              <div className="w-4 h-4 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
              Saving...
            </div>
          )}
        </header>

        {/* Content Area */}
        <div className="p-6 lg:p-10 max-w-4xl">
          {activeSection === "brand" && (
            <BrandEditor content={content} onSave={saveContent} />
          )}
          {activeSection === "hero" && (
            <HeroEditor content={content} onSave={saveContent} />
          )}
          {activeSection === "about" && (
            <AboutEditor content={content} onSave={saveContent} />
          )}
          {activeSection === "services" && (
            <ServicesEditor content={content} onSave={saveContent} />
          )}
          {activeSection === "gallery" && (
            <GalleryEditor
              content={content}
              setContent={setContent}
              setToast={setToast}
            />
          )}
          {activeSection === "contact" && (
            <ContactEditor content={content} onSave={saveContent} />
          )}
          {activeSection === "map" && (
            <MapEditor content={content} onSave={saveContent} />
          )}
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
