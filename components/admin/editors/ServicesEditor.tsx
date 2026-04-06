"use client";

import { useState } from "react";
import {
  FormInput,
  SaveButton,
  SectionHeader,
} from "@/components/admin/AdminUI";
import { SiteContent, Service } from "@/lib/types";

interface ServicesEditorProps {
  content: SiteContent;
  onSave: (data: Partial<SiteContent>) => Promise<void>;
}

export default function ServicesEditor({
  content,
  onSave,
}: ServicesEditorProps) {
  const [services, setServices] = useState<Service[]>(content.services);

  function updateService(index: number, field: keyof Service, value: string) {
    const updated = [...services];
    updated[index] = { ...updated[index], [field]: value };
    setServices(updated);
  }

  function addService() {
    setServices([...services, { title: "", description: "", icon: "⚡" }]);
  }

  function removeService(index: number) {
    setServices(services.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Services"
        description="Add, remove or update the services you provide to your customers."
      />
      {services.map((service, index) => (
        <div key={index} className="glass rounded-2xl p-6 space-y-4 relative">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground">
              Service {index + 1}
            </h3>
            <button
              onClick={() => removeService(index)}
              className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-all"
              title="Remove service"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
          <FormInput
            label="Icon (emoji or icon name)"
            value={service.icon}
            onChange={(val) => updateService(index, "icon", val)}
            placeholder="e.g. 🎨"
          />
          <FormInput
            label="Title"
            value={service.title}
            onChange={(val) => updateService(index, "title", val)}
            placeholder="Service name"
          />
          <FormInput
            label="Description"
            value={service.description}
            onChange={(val) => updateService(index, "description", val)}
            placeholder="What this service includes"
            rows={3}
          />
        </div>
      ))}

      <button
        onClick={addService}
        className="w-full py-4 rounded-2xl border-2 border-dashed border-dark-border text-foreground/40 hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all font-bold"
      >
        + Add Service
      </button>

      <div className="pt-4">
        <SaveButton onClick={() => onSave({ services })} />
      </div>
    </div>
  );
}
