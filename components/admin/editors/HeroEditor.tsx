"use client";

import { useState } from "react";
import ImageUploader from "@/components/admin/ImageUploader";
import { FormInput, SaveButton, SectionHeader } from "@/components/admin/AdminUI";
import { SiteContent } from "@/lib/types";

interface HeroEditorProps {
  content: SiteContent;
  onSave: (data: Partial<SiteContent>) => Promise<void>;
}

export default function HeroEditor({ content, onSave }: HeroEditorProps) {
  const [title, setTitle] = useState(content.hero.title);
  const [subtitle, setSubtitle] = useState(content.hero.subtitle);
  const [cta, setCta] = useState(content.hero.cta);
  const [backgroundImage, setBackgroundImage] = useState(content.hero.backgroundImage);
  const [backgroundPublicId, setBackgroundPublicId] = useState(content.hero.backgroundPublicId || "");

  function handleSave() {
    onSave({
      hero: { title, subtitle, cta, backgroundImage, backgroundPublicId },
    });
  }

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Hero Section" 
        description="The main section displayed at the top of your homepage." 
      />
      <div className="glass rounded-2xl p-6 space-y-6">
        <FormInput 
          label="Title" 
          value={title} 
          onChange={setTitle} 
          placeholder="Main heading text" 
        />
        <FormInput 
          label="Subtitle" 
          value={subtitle} 
          onChange={setSubtitle} 
          placeholder="Supporting text" 
          rows={3} 
        />
        <FormInput 
          label="CTA Button Text" 
          value={cta} 
          onChange={setCta} 
          placeholder="e.g. Get Started" 
        />
        <ImageUploader
          label="Background Image"
          currentImage={backgroundImage}
          onUpload={(url, publicId) => {
            setBackgroundImage(url);
            if (publicId) setBackgroundPublicId(publicId);
          }}
        />
      </div>
      <SaveButton onClick={handleSave} />
    </div>
  );
}
