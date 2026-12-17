'use client';

import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

export function ContactMapToggle({ mapEmbedUrl }: { mapEmbedUrl?: string }) {
  const [open, setOpen] = useState(false);

  if (!mapEmbedUrl) return null;

  return (
    <div className="pt-2">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#087E8B] hover:text-[#10243A] transition-colors"
      >
        <MapPin className="w-3.5 h-3.5" />
        <span>{open ? 'Hide Head Office Map' : 'View Head Office Location Map'}</span>
      </button>
      {open && (
        <div className="mt-3 border border-[#E2E8F0] rounded-[4px] overflow-hidden bg-white">
          <iframe
            title="ADVAIT Head Office Location Map"
            src={mapEmbedUrl}
            className="w-full h-56 border-0"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
