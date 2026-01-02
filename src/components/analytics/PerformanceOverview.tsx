"use client";

import React from "react";
import { TrendingUp, TrendingDown, Eye, Heart, MessageCircle, Share2, Bookmark, Users } from "lucide-react";
import { formatNumber } from "@/lib/formatters";

interface MetricCardProps {
  label: string;
  value: number;
  change: number;
  icon: React.ElementType;
  color: string;
}

const MetricCard = ({ label, value, change, icon: Icon, color }: MetricCardProps) => {
  const isPositive = change >= 0;
  
  return (
    <div className="p-5 rounded-2xl border border-[#E5E5E3] bg-white hover:border-[#D5D5D3] transition-all">
      <div className="flex items-center justify-between mb-3">
        <div 
          className="p-2 rounded-xl"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="h-5 w-5" style={{ color }} />
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${
          isPositive ? "text-[#16A34A]" : "text-[#EF4444]"
        }`}>
          {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
          {isPositive ? "+" : ""}{change.toFixed(1)}%
        </div>
      </div>
      <div className="text-2xl font-bold text-[#1A1A1A] mb-1">
        {formatNumber(value)}
      </div>
      <div className="text-sm text-[#737373]">{label}</div>
      <div className="text-xs text-[#A3A3A3] mt-1">vs 7 days ago</div>
    </div>
  );
};

interface PerformanceOverviewProps {
  metrics: {
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    totalShares: number;
    totalSaves: number;
    totalFollowers: number;
    avgEngagementRate: number;
    totalPosts: number;
  };
}

export const PerformanceOverview = ({ metrics }: PerformanceOverviewProps) => {
  // Mock 7-day growth percentages (all positive as requested)
  const cards: MetricCardProps[] = [
    { label: "Total Views", value: metrics.totalViews, change: 23.5, icon: Eye, color: "#16A34A" },
    { label: "Total Likes", value: metrics.totalLikes, change: 18.2, icon: Heart, color: "#EF4444" },
    { label: "Total Comments", value: metrics.totalComments, change: 31.7, icon: MessageCircle, color: "#3B82F6" },
    { label: "Total Shares", value: metrics.totalShares, change: 45.3, icon: Share2, color: "#F59E0B" },
    { label: "Total Saves", value: metrics.totalSaves, change: 28.9, icon: Bookmark, color: "#EC4899" },
    { label: "Total Followers", value: metrics.totalFollowers, change: 12.4, icon: Users, color: "#8B5CF6" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#1A1A1A]">Performance Overview</h2>
        <span className="text-sm text-[#737373]">Last 7 days comparison</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {cards.map((card) => (
          <MetricCard key={card.label} {...card} />
        ))}
      </div>
    </div>
  );
};





