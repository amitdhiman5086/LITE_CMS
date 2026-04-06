"use client";

import { useState } from "react";
import { FormInput, SaveButton, SectionHeader } from "@/components/admin/AdminUI";
import { SiteContent } from "@/lib/types";

interface ContactEditorProps {
  content: SiteContent;
  onSave: (data: Partial<SiteContent>) => Promise<void>;
}

export default function ContactEditor({ content, onSave }: ContactEditorProps) {
  const [email, setEmail] = useState(content.contact.email);
  const [phone, setPhone] = useState(content.contact.phone);
  const [address, setAddress] = useState(content.contact.address);

  function handleSave() {
    onSave({
      contact: { email, phone, address },
    });
  }

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Contact Information" 
        description="Update your business contact details displayed in the footer and contact sections." 
      />
      <div className="glass rounded-2xl p-6 space-y-6">
        <FormInput 
          label="Email Address" 
          value={email} 
          onChange={setEmail} 
          type="email" 
          placeholder="hello@example.com" 
        />
        <FormInput 
          label="Phone Number" 
          value={phone} 
          onChange={setPhone} 
          placeholder="+1 (555) 000-0000" 
        />
        <FormInput 
          label="Office Address" 
          value={address} 
          onChange={setAddress} 
          placeholder="Business address" 
          rows={2} 
        />
      </div>
      <SaveButton onClick={handleSave} />
    </div>
  );
}
