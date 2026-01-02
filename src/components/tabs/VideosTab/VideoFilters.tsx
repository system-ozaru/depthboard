import React from "react";
import { Button } from "@/components/ui/Button";
import { Search, Filter, SortDesc } from "lucide-react";

export const VideoFilters = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
      <div className="relative w-full sm:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A3A3A3]" />
        <input 
          type="text" 
          placeholder="Search videos, captions, or accounts..."
          className="w-full h-10 pl-10 pr-4 rounded-full bg-white border border-[#E5E5E3] text-[#1A1A1A] placeholder-[#A3A3A3] focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:border-transparent"
        />
      </div>
      
      <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
        <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
          <Filter className="h-4 w-4" />
          Platform
        </Button>
        <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
          Status
        </Button>
        <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
          <SortDesc className="h-4 w-4" />
          Sort: Newest
        </Button>
      </div>
    </div>
  );
};
