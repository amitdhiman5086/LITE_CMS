"use client";

import { useState } from "react";
import Image from "next/image";
import ImageUploader from "@/components/admin/ImageUploader";
import { FormInput, SectionHeader } from "@/components/admin/AdminUI";
import { SiteContent } from "@/lib/types";

interface GalleryEditorProps {
  content: SiteContent;
  setContent: (content: SiteContent) => void;
  setToast: (toast: { message: string; type: "success" | "error" } | null) => void;
}

export default function GalleryEditor({
  content,
  setContent,
  setToast,
}: GalleryEditorProps) {
  const [addingImage, setAddingImage] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newPublicId, setNewPublicId] = useState("");
  const [newCaption, setNewCaption] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleAddImage() {
    if (!newImageUrl) return;
    setAddingImage(true);
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          imageUrl: newImageUrl, 
          publicId: newPublicId,
          caption: newCaption 
        }),
      });

      if (!res.ok) throw new Error("Failed to add image");
      const data = await res.json();
      setContent({ ...content, gallery: data.gallery });
      setNewImageUrl("");
      setNewPublicId("");
      setNewCaption("");
      setToast({ message: "Image added to gallery!", type: "success" });
    } catch {
      setToast({ message: "Failed to add image", type: "error" });
    } finally {
      setAddingImage(false);
    }
  }

  async function handleDeleteImage(id: string, publicId?: string) {
    setDeletingId(id);
    try {
      // In the future, the DELETE API should handle Cloudinary deletion if publicId is provided.
      const res = await fetch(`/api/gallery?id=${id}&publicId=${publicId || ""}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      const data = await res.json();
      setContent({ ...content, gallery: data.gallery });
      setToast({ message: "Image removed from gallery", type: "success" });
    } catch {
      setToast({ message: "Failed to delete image", type: "error" });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-8">
      <SectionHeader 
        title="Gallery Management" 
        description="Upload photos of your work to showcase in the gallery section." 
      />
      
      {/* Add new image */}
      <div className="glass rounded-2xl p-6 space-y-4 shadow-xl shadow-primary/5">
        <h3 className="text-lg font-bold text-foreground">Add New Image</h3>
        <ImageUploader
          label="Upload Image"
          currentImage={newImageUrl}
          onUpload={(url, publicId) => {
            setNewImageUrl(url);
            if (publicId) setNewPublicId(publicId);
          }}
        />
        {newImageUrl && (
          <div className="space-y-4 animate-fade-in">
            <FormInput
              label="Caption (optional)"
              value={newCaption}
              onChange={setNewCaption}
              placeholder="Brief description of the image"
            />
            <button
              onClick={handleAddImage}
              disabled={addingImage}
              className="px-6 py-2.5 rounded-xl font-bold text-white gradient-bg hover:opacity-90 transition-all disabled:opacity-50 text-sm shadow-lg shadow-primary/20"
            >
              {addingImage ? "Adding..." : "Confirm & Add to Gallery"}
            </button>
          </div>
        )}
      </div>

      {/* Existing Gallery */}
      {content.gallery.length > 0 && (
        <div className="glass rounded-2xl p-6 shadow-xl shadow-primary/5">
          <h3 className="text-lg font-bold text-foreground mb-6">
            Current Gallery ({content.gallery.length} items)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {content.gallery.map((item) => (
              <div key={item._id} className="relative group aspect-square rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={item.imageUrl}
                  alt={item.caption || "Gallery image"}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                {/* Delete overlay */}
                <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                  <button
                    onClick={() => item._id && handleDeleteImage(item._id, item.publicId)}
                    disabled={deletingId === item._id}
                    className="p-3 rounded-xl bg-red-500/90 text-white hover:bg-red-500 transition-all transform scale-90 group-hover:scale-100"
                    title="Remove item"
                  >
                    {deletingId === item._id ? (
                      <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    ) : (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                </div>
                {/* Caption tag */}
                {item.caption && (
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-linear-to-t from-accent/95 to-transparent">
                    <p className="text-foreground text-xs font-bold truncate">{item.caption}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
