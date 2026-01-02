"use client";

import React, { useState } from "react";
import { PlatformFilter } from "./PlatformFilter";
import { AddColumnsModal } from "./AddColumnsModal";
import { Calendar, ChevronDown, Plus, SlidersHorizontal, ArrowUpDown } from "lucide-react";

interface VideoTableFiltersProps {
  videoCount: number;
  selectedColumns: string[];
  onColumnsChange: (columns: string[]) => void;
}

export const VideoTableFilters = ({ videoCount, selectedColumns, onColumnsChange }: VideoTableFiltersProps) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  return (
    <div className="space-y-4">
      {/* Top row with count and track button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-[#16A34A] flex items-center justify-center">
            <span className="text-white text-xs">✓</span>
          </div>
          <span className="text-sm font-medium text-[#1A1A1A]">{videoCount} Tracked Videos</span>
        </div>
        
        <button className="flex items-center gap-2 px-4 py-2 bg-[#6366F1] text-white text-sm font-medium rounded-lg hover:bg-[#5558DD] transition-colors">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          Track Videos
        </button>
      </div>

      {/* Filter row */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Platform filters */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#737373] uppercase tracking-wider">Filter by Platform</span>
            <PlatformFilter
              selectedPlatforms={selectedPlatforms}
              onTogglePlatform={togglePlatform}
            />
          </div>
        </div>

        {/* Date range and collection filters */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#737373] uppercase tracking-wider">Filter Metrics by Date Range</span>
            <button className="px-3 py-1.5 text-sm border border-[#E5E5E3] rounded-lg bg-white hover:bg-[#F5F5F3] text-[#1A1A1A]">
              All Time
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-[#E5E5E3] rounded-lg bg-white hover:bg-[#F5F5F3] text-[#737373]">
              <Calendar className="h-4 w-4" />
              Date Range
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#737373] uppercase tracking-wider">Filter by Collection</span>
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-[#E5E5E3] rounded-lg bg-white hover:bg-[#F5F5F3] text-[#1A1A1A]">
              Select Collections
              <ChevronDown className="h-4 w-4 text-[#737373]" />
            </button>
          </div>
        </div>
      </div>

      {/* Sort and column controls */}
      <div className="flex items-center justify-end gap-2">
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-[#E5E5E3] rounded-lg bg-white hover:bg-[#F5F5F3] text-[#1A1A1A]">
          <ArrowUpDown className="h-4 w-4" />
          Sort (1)
        </button>
        
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-[#E5E5E3] rounded-lg bg-white hover:bg-[#F5F5F3] text-[#1A1A1A]">
          <SlidersHorizontal className="h-4 w-4" />
          Advanced
        </button>

        <div className="relative">
          <button 
            onClick={() => setIsColumnModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-[#6366F1] border border-[#6366F1] rounded-lg bg-white hover:bg-[#F5F5F3]"
          >
            <Plus className="h-4 w-4" />
            Add Column
          </button>
          
          <AddColumnsModal
            isOpen={isColumnModalOpen}
            onClose={() => setIsColumnModalOpen(false)}
            selectedColumns={selectedColumns}
            onApply={onColumnsChange}
          />
        </div>
      </div>
    </div>
  );
};







