"use client";

import React, { useState, useEffect } from "react";
import { AccountsTable } from "@/components/tabs/AccountsTab/AccountsTable";
import { Account } from "@/types/account";
import { fetchAccounts } from "@/services/videoDataService";
import { LoadingState } from "@/components/shared/LoadingState";
import { PlatformFilter } from "@/components/tabs/VideosTab/PlatformFilter";
import { Calendar, ChevronDown, ArrowUpDown, SlidersHorizontal } from "lucide-react";

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  useEffect(() => {
    async function loadAccounts() {
      setLoading(true);
      const data = await fetchAccounts();
      setAccounts(data);
      setLoading(false);
    }
    loadAccounts();
  }, []);

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  // Filter accounts by selected platforms
  const filteredAccounts = selectedPlatforms.length > 0
    ? accounts.filter(account => selectedPlatforms.includes(account.platform))
    : accounts;

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">All Accounts</h1>
        </div>
        <LoadingState message="Loading accounts..." />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-[#1A1A1A]">All Accounts</h1>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {/* Top row with count and track button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-[#16A34A] flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
            <span className="text-sm font-medium text-[#1A1A1A]">{accounts.length} Tracked Accounts</span>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-[#6366F1] text-white text-sm font-medium rounded-lg hover:bg-[#5558DD] transition-colors">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            Track Accounts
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

        {/* Sort controls */}
        <div className="flex items-center justify-end gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-[#E5E5E3] rounded-lg bg-white hover:bg-[#F5F5F3] text-[#1A1A1A]">
            <ArrowUpDown className="h-4 w-4" />
            Sort (1)
          </button>
          
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-[#E5E5E3] rounded-lg bg-white hover:bg-[#F5F5F3] text-[#1A1A1A]">
            <SlidersHorizontal className="h-4 w-4" />
            Advanced
          </button>
        </div>
      </div>

      <AccountsTable accounts={filteredAccounts} />
    </div>
  );
}

