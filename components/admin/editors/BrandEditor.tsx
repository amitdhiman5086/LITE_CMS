"use client";

import { useState } from "react";
import ImageUploader from "@/components/admin/ImageUploader";
import { FormInput, SaveButton, SectionHeader } from "@/components/admin/AdminUI";
import { SiteContent } from "@/lib/types";

interface BrandEditorProps {
  content: SiteContent;
  onSave: (data: Partial<SiteContent>) => Promise<void>;
}

export default function BrandEditor({ content, onSave }: BrandEditorProps) {
  const [name, setName] = useState(content.brand.name);
  const [logo, setLogo] = useState(content.brand.logo);
  const [logoPublicId, setLogoPublicId] = useState(content.brand.logoPublicId || "");

  function handleSave() {
    onSave({
      brand: { name, logo, logoPublicId },
    });
  }

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Brand Identity" 
        description="Manage your business name and logo displayed across the site." 
      />
      <div className="glass rounded-2xl p-6 space-y-6">
        <FormInput 
          label="Brand Name" 
          value={name} 
          onChange={setName} 
          placeholder="Your Business Name" 
        />
        <ImageUploader
          label="Brand Logo"
          currentImage={logo}
          onUpload={(url, publicId) => {
            setLogo(url);
            if (publicId) setLogoPublicId(publicId);
          }}
        />
      </div>
      <SaveButton onClick={handleSave} />
    </div>
  );
}
