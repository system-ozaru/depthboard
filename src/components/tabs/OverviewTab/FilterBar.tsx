"use client";

import React from "react";
import { ChevronDown, X, Calendar, Download } from "lucide-react";

export const FilterBar = () => {
  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      {/* Left side filters */}
      <div className="flex items-center gap-3">
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E5E5E3] bg-white text-sm text-[#1A1A1A] hover:bg-[#F5F5F3] hover:border-[#D5D5D3] transition-all">
          All Accounts
          <X className="h-3 w-3 text-[#A3A3A3]" />
          <ChevronDown className="h-4 w-4 text-[#A3A3A3]" />
        </button>
        
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E5E5E3] bg-white text-sm text-[#1A1A1A] hover:bg-[#F5F5F3] hover:border-[#D5D5D3] transition-all">
          All Platforms
          <X className="h-3 w-3 text-[#A3A3A3]" />
          <ChevronDown className="h-4 w-4 text-[#A3A3A3]" />
        </button>
      </div>

      {/* Right side filters */}
      <div className="flex items-center gap-3">
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E5E5E3] bg-white text-sm text-[#1A1A1A] hover:bg-[#F5F5F3] hover:border-[#D5D5D3] transition-all">
          <Calendar className="h-4 w-4 text-[#A3A3A3]" />
          16/12/2025 - 22/12/2025
          <X className="h-3 w-3 text-[#A3A3A3]" />
        </button>
        
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E5E5E3] bg-white text-sm text-[#1A1A1A] hover:bg-[#F5F5F3] hover:border-[#D5D5D3] transition-all">
          Last 7 days
          <ChevronDown className="h-4 w-4 text-[#A3A3A3]" />
        </button>
        
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E5E5E3] bg-white text-sm text-[#1A1A1A] hover:bg-[#F5F5F3] hover:border-[#D5D5D3] transition-all">
          <Download className="h-4 w-4 text-[#A3A3A3]" />
          Export
          <ChevronDown className="h-4 w-4 text-[#A3A3A3]" />
        </button>
      </div>
    </div>
  );
};
