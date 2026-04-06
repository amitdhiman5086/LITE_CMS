"use client";

import { useState } from "react";
import { FormInput, SaveButton, SectionHeader } from "@/components/admin/AdminUI";
import { SiteContent } from "@/lib/types";

interface MapEditorProps {
  content: SiteContent;
  onSave: (data: Partial<SiteContent>) => Promise<void>;
}

export default function MapEditor({ content, onSave }: MapEditorProps) {
  const [lat, setLat] = useState(String(content.map.lat));
  const [lng, setLng] = useState(String(content.map.lng));

  const previewUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${Number(lng) - 0.01}%2C${Number(lat) - 0.01}%2C${Number(lng) + 0.01}%2C${Number(lat) + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;

  function handleSave() {
    onSave({
      map: { 
        lat: parseFloat(lat) || 0, 
        lng: parseFloat(lng) || 0 
      },
    });
  }

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Map Location" 
        description="Set the geographic coordinates for your business location." 
      />
      <div className="glass rounded-2xl p-6 space-y-6">
        <p className="text-sm text-muted-text">
          Enter the latitude and longitude of your business. The map preview uses OpenStreetMap.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <FormInput 
            label="Latitude" 
            value={lat} 
            onChange={setLat} 
            placeholder="e.g. 28.6139" 
          />
          <FormInput 
            label="Longitude" 
            value={lng} 
            onChange={setLng} 
            placeholder="e.g. 77.2090" 
          />
        </div>

        {/* Preview */}
        <div>
          <label className="block text-sm font-medium text-muted-text mb-2">Preview</label>
          <div className="rounded-xl overflow-hidden border border-dark-border aspect-video">
            <iframe
              src={previewUrl}
              width="100%"
              height="100%"
              className="w-full border-0"
              style={{ filter: "invert(90%) hue-rotate(180deg) brightness(1.1) contrast(1.1)" }}
              loading="lazy"
              title="Map Preview"
            />
          </div>
        </div>
      </div>
      <SaveButton onClick={handleSave} />
    </div>
  );
}
