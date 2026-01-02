"use client";

import React, { useState, useEffect, useCallback } from "react";
import { AccountsOverview } from "@/components/manage/AccountsOverview";
import { ScheduleCalendar } from "@/components/manage/ScheduleCalendar";
import { Plus, Sparkles, Loader2 } from "lucide-react";
import Link from "next/link";
import { 
  fetchGrowlarkPosts, 
  getOwnedAccounts, 
  generateScheduledPosts,
  OwnedAccount,
  ScheduledPostFromDB 
} from "@/services/manageDataService";

export default function ManagePage() {
  const [loading, setLoading] = useState(true);
  const [accounts, setAccounts] = useState<OwnedAccount[]>([]);
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPostFromDB[]>([]);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const posts = await fetchGrowlarkPosts();
      const ownedAccounts = getOwnedAccounts(posts);
      const scheduled = generateScheduledPosts(posts);
      
      setAccounts(ownedAccounts);
      setScheduledPosts(scheduled);
      setLoading(false);
    }
    loadData();
  }, []);

  // Handler to reschedule a post to a new date/time
  const handleReschedule = useCallback((postId: string, newDateTime: Date) => {
    setScheduledPosts(prev => 
      prev.map(post => 
        post.id === postId 
          ? { ...post, scheduledFor: newDateTime.toISOString() }
          : post
      )
    );
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 text-[#737373] animate-spin" />
          <p className="text-[#737373]">Loading your accounts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">Manage</h1>
          <p className="text-sm text-[#737373] mt-0.5">Your accounts and scheduled content</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Link
            href="/create"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E5E3] rounded-lg text-sm font-medium text-[#1A1A1A] hover:bg-[#F5F5F3] transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Account
          </Link>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] rounded-lg text-sm font-medium text-white hover:bg-[#333] transition-colors">
            <Sparkles className="h-4 w-4" />
            Schedule Post
          </button>
        </div>
      </div>

      {/* Accounts Overview - Clean Row Layout */}
      <AccountsOverview 
        accounts={accounts} 
        scheduledPosts={scheduledPosts}
        onReschedule={handleReschedule}
      />

      {/* Calendar with Video Previews */}
      <ScheduleCalendar scheduledPosts={scheduledPosts} />
    </div>
  );
}
