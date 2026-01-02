"use client";

import React from "react";
import { OWNED_ACCOUNTS } from "@/data/ownedAccountsData";
import { OwnedAccount } from "@/types/ownedAccount";
import { formatNumber } from "@/lib/formatters";
import { FaTiktok, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MoreHorizontal, ExternalLink, TrendingUp, Users, Video, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case "tiktok":
      return <FaTiktok className="h-4 w-4" />;
    case "instagram":
      return <FaInstagram className="h-4 w-4" />;
    case "youtube":
      return <FaYoutube className="h-4 w-4" />;
    case "twitter":
      return <FaXTwitter className="h-4 w-4" />;
    default:
      return null;
  }
};

const getPlatformColor = (platform: string) => {
  switch (platform) {
    case "tiktok":
      return "bg-black text-white";
    case "instagram":
      return "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white";
    case "youtube":
      return "bg-[#FF0000] text-white";
    case "twitter":
      return "bg-black text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

const getPlatformBgLight = (platform: string) => {
  switch (platform) {
    case "tiktok":
      return "bg-black/5";
    case "instagram":
      return "bg-pink-500/10";
    case "youtube":
      return "bg-red-500/10";
    case "twitter":
      return "bg-gray-500/10";
    default:
      return "bg-gray-100";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-700";
    case "paused":
      return "bg-yellow-100 text-yellow-700";
    case "pending":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const AccountCard = ({ account }: { account: OwnedAccount }) => {
  const daysSincePost = Math.floor(
    (Date.now() - new Date(account.lastPostDate).getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="group bg-white rounded-2xl border border-[#E5E5E3] p-5 hover:shadow-xl hover:border-[#8B5CF6]/30 transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Avatar with platform badge */}
          <div className="relative">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold",
              getPlatformBgLight(account.platform)
            )}>
              {account.displayName.charAt(0)}
            </div>
            <div className={cn(
              "absolute -bottom-1 -right-1 w-6 h-6 rounded-lg flex items-center justify-center",
              getPlatformColor(account.platform)
            )}>
              {getPlatformIcon(account.platform)}
            </div>
          </div>
          
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[#1A1A1A]">{account.displayName}</span>
              {account.isVerified && (
                <CheckCircle2 className="h-4 w-4 text-[#8B5CF6] fill-[#8B5CF6]/20" />
              )}
            </div>
            <span className="text-sm text-[#737373]">{account.username}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className={cn(
            "px-2 py-1 rounded-full text-xs font-medium capitalize",
            getStatusColor(account.status)
          )}>
            {account.status}
          </span>
          <button className="p-1.5 rounded-lg hover:bg-[#F5F5F3] opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreHorizontal className="h-4 w-4 text-[#737373]" />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center p-3 rounded-xl bg-[#F5F5F3]">
          <div className="flex items-center justify-center gap-1 text-[#737373] mb-1">
            <Users className="h-3 w-3" />
            <span className="text-xs">Followers</span>
          </div>
          <p className="font-semibold text-[#1A1A1A]">{formatNumber(account.followers)}</p>
        </div>
        <div className="text-center p-3 rounded-xl bg-[#F5F5F3]">
          <div className="flex items-center justify-center gap-1 text-[#737373] mb-1">
            <Video className="h-3 w-3" />
            <span className="text-xs">Posts</span>
          </div>
          <p className="font-semibold text-[#1A1A1A]">{account.totalPosts}</p>
        </div>
        <div className="text-center p-3 rounded-xl bg-[#F5F5F3]">
          <div className="flex items-center justify-center gap-1 text-[#737373] mb-1">
            <TrendingUp className="h-3 w-3" />
            <span className="text-xs">Eng. Rate</span>
          </div>
          <p className="font-semibold text-[#1A1A1A]">{account.avgEngagement}%</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-[#E5E5E3]">
        <span className="text-xs text-[#A3A3A3]">
          {daysSincePost === 0 ? "Posted today" : `Last post ${daysSincePost}d ago`}
        </span>
        <button className="flex items-center gap-1 text-xs text-[#8B5CF6] font-medium hover:underline">
          View Profile
          <ExternalLink className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};

export const OwnedAccountsSection = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#1A1A1A]">Your Accounts</h2>
        <span className="text-sm text-[#737373]">{OWNED_ACCOUNTS.length} connected</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {OWNED_ACCOUNTS.map((account) => (
          <AccountCard key={account.id} account={account} />
        ))}
      </div>
    </div>
  );
};







