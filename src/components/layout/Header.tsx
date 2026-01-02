"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Collection } from "@/types/collection";

interface HeaderProps {
  collection: Collection;
}

export const Header = ({ collection }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-10 border-b border-[#E5E5E3] bg-white/80 backdrop-blur-xl">
      <div className="px-6 py-4">
        {/* Top Bar: Title & Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold text-[#1A1A1A] tracking-tight">{collection.name}</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              Book A Call
            </Button>
            <Button variant="primary" size="sm">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
