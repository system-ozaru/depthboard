"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface PlatformFilterProps {
  selectedPlatforms: string[];
  onTogglePlatform: (platform: string) => void;
}

const platforms = [
  { id: "facebook", icon: "f", label: "Facebook", color: "#1877F2" },
  { id: "instagram", icon: "📷", label: "Instagram", color: "#E4405F" },
  { id: "snapchat", icon: "👻", label: "Snapchat", color: "#FFFC00" },
  { id: "tiktok", icon: "♪", label: "TikTok", color: "#000000" },
  { id: "twitter", icon: "𝕏", label: "X", color: "#000000" },
  { id: "youtube", icon: "▶", label: "YouTube", color: "#FF0000" },
];

export const PlatformFilter = ({ selectedPlatforms, onTogglePlatform }: PlatformFilterProps) => {
  const isSelected = (id: string) => selectedPlatforms.length === 0 || selectedPlatforms.includes(id);

  return (
    <div className="flex items-center gap-1">
      {platforms.map((platform) => (
        <div key={platform.id} className="relative group">
          <button
            onClick={() => onTogglePlatform(platform.id)}
            className={cn(
              "w-9 h-9 rounded-lg flex items-center justify-center text-sm transition-all border",
              isSelected(platform.id)
                ? "bg-white border-[#E5E5E3] text-[#1A1A1A] shadow-sm"
                : "bg-[#F5F5F3] border-transparent text-[#A3A3A3] hover:bg-white hover:border-[#E5E5E3]"
            )}
          >
            {platform.icon}
          </button>
          
          {/* Tooltip */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#1A1A1A] text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
            {platform.label}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1A1A1A]" />
          </div>
        </div>
      ))}
    </div>
  );
};
