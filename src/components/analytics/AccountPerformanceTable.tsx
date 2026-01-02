"use client";

import React from "react";
import { TrendingUp, ExternalLink } from "lucide-react";
import { formatNumber } from "@/lib/formatters";
import { PlatformIcon } from "@/components/shared/PlatformIcon";

interface AccountPerformance {
  username: string;
  platform: "instagram" | "tiktok";
  currentViews: number;
  previousViews: number;
  currentLikes: number;
  previousLikes: number;
  currentEngagement: number;
  previousEngagement: number;
  postsThisWeek: number;
  postsLastWeek: number;
}

interface AccountPerformanceTableProps {
  accounts: AccountPerformance[];
}

const ChangeIndicator = ({ current, previous }: { current: number; previous: number }) => {
  const change = previous > 0 ? ((current - previous) / previous) * 100 : 100;
  const isPositive = change >= 0;

  return (
    <div className={`flex items-center gap-1 text-sm font-medium ${
      isPositive ? "text-[#16A34A]" : "text-[#EF4444]"
    }`}>
      <TrendingUp className={`h-3.5 w-3.5 ${!isPositive && "rotate-180"}`} />
      {isPositive ? "+" : ""}{change.toFixed(1)}%
    </div>
  );
};

export const AccountPerformanceTable = ({ accounts }: AccountPerformanceTableProps) => {
  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white overflow-hidden">
      <div className="p-6 border-b border-[#E5E5E3]">
        <h3 className="text-lg font-semibold text-[#1A1A1A]">Account Performance Comparison</h3>
        <p className="text-sm text-[#737373] mt-1">Current week vs previous week metrics</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#FAFAF8]">
              <th className="text-left px-6 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Account</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Views</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Change</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Likes</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Change</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Engagement</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Change</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Posts</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-[#737373] uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account, index) => (
              <tr
                key={account.username}
                className={`border-b border-[#E5E5E3] hover:bg-[#FAFAF8] transition-colors ${
                  index === accounts.length - 1 ? "border-b-0" : ""
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#A3A3A3] to-[#737373] flex items-center justify-center text-white font-medium">
                      {account.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#1A1A1A]">@{account.username}</span>
                        <PlatformIcon platform={account.platform} size="sm" />
                      </div>
                    </div>
                  </div>
                </td>
                <td className="text-right px-4 py-4 font-medium text-[#1A1A1A]">
                  {formatNumber(account.currentViews)}
                </td>
                <td className="text-right px-4 py-4">
                  <ChangeIndicator current={account.currentViews} previous={account.previousViews} />
                </td>
                <td className="text-right px-4 py-4 font-medium text-[#1A1A1A]">
                  {formatNumber(account.currentLikes)}
                </td>
                <td className="text-right px-4 py-4">
                  <ChangeIndicator current={account.currentLikes} previous={account.previousLikes} />
                </td>
                <td className="text-right px-4 py-4 font-medium text-[#1A1A1A]">
                  {account.currentEngagement.toFixed(1)}%
                </td>
                <td className="text-right px-4 py-4">
                  <ChangeIndicator current={account.currentEngagement} previous={account.previousEngagement} />
                </td>
                <td className="text-right px-4 py-4">
                  <span className="font-medium text-[#1A1A1A]">{account.postsThisWeek}</span>
                  <span className="text-[#737373]"> / {account.postsLastWeek}</span>
                </td>
                <td className="text-center px-4 py-4">
                  <a
                    href={`https://instagram.com/${account.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-[#3B82F6] hover:underline"
                  >
                    View <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};





