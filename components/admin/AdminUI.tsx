"use client";

import React from "react";

interface FormInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
  placeholder?: string;
  rows?: number;
}

export function FormInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  rows,
}: FormInputProps) {
  const baseClasses =
    "w-full px-4 py-3 rounded-xl bg-dark-card border border-dark-border text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all font-medium";

  return (
    <div>
      <label className="block text-sm font-bold text-foreground/80 mb-2">{label}</label>
      {rows ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          placeholder={placeholder}
          className={`${baseClasses} resize-none`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={baseClasses}
        />
      )}
    </div>
  );
}

interface SaveButtonProps {
  onClick: () => void;
  saving?: boolean;
}

export function SaveButton({ onClick, saving }: SaveButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className="px-8 py-3 rounded-xl font-bold text-white gradient-bg hover:opacity-90 transition-all disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-primary/20"
    >
      {saving ? (
        <>
          <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          Saving...
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
          Save Changes
        </>
      )}
    </button>
  );
}

export function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-foreground mb-1">{title}</h2>
      {description && <p className="text-sm font-medium text-foreground/60">{description}</p>}
    </div>
  );
}
