"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { FaFacebookF, FaInstagram, FaSnapchatGhost, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { TbBrandOpenai } from "react-icons/tb";

const platforms = [
  { id: "facebook", name: "Facebook", icon: FaFacebookF, color: "#1877F2" },
  { id: "instagram", name: "Instagram", icon: FaInstagram, color: "#E4405F" },
  { id: "snapchat", name: "Snapchat", icon: FaSnapchatGhost, color: "#FFFC00" },
  { id: "openai", name: "OpenAI Sora", icon: TbBrandOpenai, color: "#000000" },
  { id: "tiktok", name: "TikTok", icon: FaTiktok, color: "#000000" },
  { id: "twitter", name: "Twitter / X", icon: FaXTwitter, color: "#000000" },
  { id: "youtube", name: "YouTube", icon: FaYoutube, color: "#FF0000" },
];

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showPlatformWarning, setShowPlatformWarning] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (searchQuery && !selectedPlatform) {
      setShowPlatformWarning(true);
      return;
    }
    // Handle search logic here
    console.log("Searching for:", searchQuery, "on platform:", selectedPlatform);
  };

  const handlePlatformSelect = (platformId: string) => {
    setSelectedPlatform(platformId);
    setIsDropdownOpen(false);
    setShowPlatformWarning(false);
  };

  const selectedPlatformData = platforms.find(p => p.id === selectedPlatform);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 -mt-20">
      <div className="w-full max-w-3xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-semibold text-[#1A1A1A]">Explore Accounts</h1>
          <p className="text-[#737373]">Search & analyze accounts before tracking</p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className={cn(
            "flex items-center bg-white border rounded-full overflow-visible transition-all",
            searchQuery ? "border-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/10" : "border-[#E5E5E3]"
          )}>
            {/* Search Input */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowPlatformWarning(false);
              }}
              placeholder="Enter URL or username (e.g., tiktok.com/@username)"
              className="flex-1 px-6 py-4 text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:outline-none bg-transparent"
            />

            {/* Platform Dropdown - Always visible */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-[#737373] hover:text-[#1A1A1A] transition-colors whitespace-nowrap"
              >
                {selectedPlatformData ? (
                  <>
                    <selectedPlatformData.icon className="w-4 h-4" />
                    <span>{selectedPlatformData.name}</span>
                  </>
                ) : (
                  <span>Select platform</span>
                )}
                <ChevronDown className={cn(
                  "h-4 w-4 transition-transform",
                  isDropdownOpen && "rotate-180"
                )} />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-[#E5E5E3] rounded-xl shadow-xl py-2 z-50">
                  {platforms.map((platform) => {
                    const IconComponent = platform.icon;
                    return (
                      <button
                        key={platform.id}
                        onClick={() => handlePlatformSelect(platform.id)}
                        className={cn(
                          "flex items-center gap-3 w-full px-4 py-3 text-sm text-left hover:bg-[#F5F5F3] transition-colors",
                          selectedPlatform === platform.id && "bg-[#F5F5F3]"
                        )}
                      >
                        <div className="w-7 h-7 rounded-lg bg-[#F5F5F3] flex items-center justify-center">
                          <IconComponent className="w-4 h-4 text-[#1A1A1A]" />
                        </div>
                        <span className="text-[#1A1A1A]">{platform.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className={cn(
                "flex items-center justify-center w-12 h-12 m-1 rounded-full transition-colors",
                searchQuery 
                  ? "bg-[#8B5CF6] hover:bg-[#7C3AED] text-white" 
                  : "bg-[#E5E5E3] text-[#A3A3A3]"
              )}
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Platform Warning */}
          {showPlatformWarning && (
            <div className="flex justify-center mt-4">
              <span className="px-4 py-2 text-sm text-[#8B5CF6] border border-[#8B5CF6] rounded-full">
                Please select a platform to continue
              </span>
            </div>
          )}
        </div>

        {/* Helper Text */}
        <p className="text-center text-sm text-[#A3A3A3]">
          Start by searching for an account above.
        </p>
      </div>
    </div>
  );
}

