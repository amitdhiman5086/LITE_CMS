"use client";

import { useState } from "react";
import ImageUploader from "@/components/admin/ImageUploader";
import { FormInput, SaveButton, SectionHeader } from "@/components/admin/AdminUI";
import { SiteContent, Stat } from "@/lib/types";

interface AboutEditorProps {
  content: SiteContent;
  onSave: (data: Partial<SiteContent>) => Promise<void>;
}

export default function AboutEditor({ content, onSave }: AboutEditorProps) {
  const [title, setTitle] = useState(content.about.title);
  const [text, setText] = useState(content.about.text);
  const [image, setImage] = useState(content.about.image);
  const [imagePublicId, setImagePublicId] = useState(content.about.imagePublicId || "");
  const [stats, setStats] = useState<Stat[]>(content.about.stats || []);

  function handleSave() {
    onSave({
      about: { title, text, image, imagePublicId, stats },
    });
  }

  function updateStat(index: number, field: keyof Stat, value: string) {
    const updated = [...stats];
    updated[index] = { ...updated[index], [field]: value };
    setStats(updated);
  }

  function addStat() {
    setStats([...stats, { number: "", label: "" }]);
  }

  function removeStat(index: number) {
    setStats(stats.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="About Section" 
        description="Tell the story of your business and what you stand for." 
      />
      <div className="glass rounded-2xl p-6 space-y-6">
        <FormInput 
          label="Title" 
          value={title} 
          onChange={setTitle} 
          placeholder="About Us" 
        />
        <FormInput 
          label="Description" 
          value={text} 
          onChange={setText} 
          placeholder="Tell your story..." 
          rows={6} 
        />
        <ImageUploader
          label="About Image"
          currentImage={image}
          onUpload={(url, publicId) => {
            setImage(url);
            if (publicId) setImagePublicId(publicId);
          }}
        />
      </div>

      <div className="glass rounded-2xl p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">Project Statistics</h3>
          <button
            onClick={addStat}
            className="px-4 py-2 rounded-xl text-xs font-bold gradient-bg text-white hover:opacity-90 transition-all font-bold"
          >
            + Add Stat
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-dark-card p-4 rounded-xl border border-dark-border relative group">
              <button
                onClick={() => removeStat(index)}
                className="absolute -top-2 -right-2 p-1.5 rounded-full bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white opacity-0 group-hover:opacity-100 transition-all z-10"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="space-y-3">
                <FormInput
                  label="Number"
                  value={stat.number}
                  onChange={(val) => updateStat(index, "number", val)}
                  placeholder="e.g. 10+"
                />
                <FormInput
                  label="Label"
                  value={stat.label}
                  onChange={(val) => updateStat(index, "label", val)}
                  placeholder="e.g. Years"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <SaveButton onClick={handleSave} />
    </div>
  );
}
