"use client";

import React from "react";
import { OWNED_ACCOUNTS, SCHEDULED_POSTS } from "@/data/ownedAccountsData";
import { formatNumber } from "@/lib/formatters";
import { Users, Video, TrendingUp, Calendar, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change?: number;
  icon: React.ReactNode;
  color: string;
}

const StatCard = ({ title, value, change, icon, color }: StatCardProps) => (
  <div className="bg-white rounded-2xl border border-[#E5E5E3] p-5 hover:shadow-lg transition-shadow">
    <div className="flex items-start justify-between">
      <div className="space-y-3">
        <p className="text-sm text-[#737373]">{title}</p>
        <p className="text-3xl font-bold text-[#1A1A1A]">{value}</p>
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-sm ${change >= 0 ? "text-green-600" : "text-red-500"}`}>
            {change >= 0 ? (
              <ArrowUpRight className="h-4 w-4" />
            ) : (
              <ArrowDownRight className="h-4 w-4" />
            )}
            <span>{Math.abs(change)}% vs last week</span>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        {icon}
      </div>
    </div>
  </div>
);

export const QuickStats = () => {
  const totalFollowers = OWNED_ACCOUNTS.reduce((sum, acc) => sum + acc.followers, 0);
  const totalPosts = OWNED_ACCOUNTS.reduce((sum, acc) => sum + acc.totalPosts, 0);
  const avgEngagement = OWNED_ACCOUNTS.reduce((sum, acc) => sum + acc.avgEngagement, 0) / OWNED_ACCOUNTS.length;
  const scheduledCount = SCHEDULED_POSTS.filter(p => p.status === "scheduled").length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total Followers"
        value={formatNumber(totalFollowers)}
        change={12.5}
        icon={<Users className="h-5 w-5 text-[#8B5CF6]" />}
        color="bg-[#8B5CF6]/10"
      />
      <StatCard
        title="Total Posts"
        value={formatNumber(totalPosts)}
        change={8.2}
        icon={<Video className="h-5 w-5 text-[#F97316]" />}
        color="bg-[#F97316]/10"
      />
      <StatCard
        title="Avg. Engagement"
        value={`${avgEngagement.toFixed(1)}%`}
        change={-2.1}
        icon={<TrendingUp className="h-5 w-5 text-[#10B981]" />}
        color="bg-[#10B981]/10"
      />
      <StatCard
        title="Scheduled Posts"
        value={scheduledCount.toString()}
        icon={<Calendar className="h-5 w-5 text-[#3B82F6]" />}
        color="bg-[#3B82F6]/10"
      />
    </div>
  );
};







