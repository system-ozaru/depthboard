"use client";

import React, { useEffect, useState } from "react";
import { PerformanceOverview } from "@/components/analytics/PerformanceOverview";
import { GrowthTrendChart } from "@/components/analytics/GrowthTrendChart";
import { EngagementPieChart } from "@/components/analytics/EngagementPieChart";
import { TopPerformersChart } from "@/components/analytics/TopPerformersChart";
import { AccountPerformanceTable } from "@/components/analytics/AccountPerformanceTable";
import { AudienceSegments } from "@/components/analytics/AudienceSegments";
import { LoadingState } from "@/components/shared/LoadingState";
import { fetchVideos, fetchAccounts } from "@/services/videoDataService";
import { Video } from "@/types/video";
import { Account } from "@/types/account";

export default function AnalyticsPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [videosData, accountsData] = await Promise.all([
        fetchVideos(),
        fetchAccounts(),
      ]);
      setVideos(videosData);
      setAccounts(accountsData);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <LoadingState message="Loading analytics..." />
      </div>
    );
  }

  // Calculate metrics from real data
  const totalViews = videos.reduce((sum, v) => sum + v.metrics.views, 0);
  const totalLikes = videos.reduce((sum, v) => sum + v.metrics.likes, 0);
  const totalComments = videos.reduce((sum, v) => sum + v.metrics.comments, 0);
  const totalShares = videos.reduce((sum, v) => sum + v.metrics.shares, 0);
  const totalSaves = videos.reduce((sum, v) => sum + v.metrics.saves, 0);
  
  // Mock follower count (sum of account total views as a proxy for reach)
  const totalFollowers = accounts.reduce((sum, a) => sum + (a.stats?.totalViews || 50000), 0);
  const avgEngagementRate = videos.length > 0
    ? videos.reduce((sum, v) => sum + v.metrics.engagementRate, 0) / videos.length
    : 0;

  const metrics = {
    totalViews,
    totalLikes,
    totalComments,
    totalShares,
    totalSaves,
    totalFollowers,
    avgEngagementRate,
    totalPosts: videos.length,
  };

  // Prepare account data for TopPerformersChart
  const accountPerformance = accounts.map((account) => {
    const accountVideos = videos.filter((v) => v.account.username === account.username);
    const views = accountVideos.reduce((sum, v) => sum + v.metrics.views, 0);
    const engagement = accountVideos.length > 0
      ? accountVideos.reduce((sum, v) => sum + v.metrics.engagementRate, 0) / accountVideos.length
      : 0;
    
    return {
      username: account.username,
      views,
      engagement,
      growth: 15 + Math.random() * 35, // Mock growth 15-50%
    };
  });

  // Prepare detailed account performance for table
  const accountTableData = accounts.map((account) => {
    const accountVideos = videos.filter((v) => v.account.username === account.username);
    const currentViews = accountVideos.reduce((sum, v) => sum + v.metrics.views, 0);
    const currentLikes = accountVideos.reduce((sum, v) => sum + v.metrics.likes, 0);
    const currentEngagement = accountVideos.length > 0
      ? accountVideos.reduce((sum, v) => sum + v.metrics.engagementRate, 0) / accountVideos.length
      : 0;
    
    // Mock previous week data (slightly lower to show growth)
    const growthFactor = 0.7 + Math.random() * 0.2; // 70-90% of current (so current is 10-30% higher)
    
    return {
      username: account.username,
      platform: account.platform as "instagram" | "tiktok",
      currentViews,
      previousViews: Math.floor(currentViews * growthFactor),
      currentLikes,
      previousLikes: Math.floor(currentLikes * growthFactor),
      currentEngagement,
      previousEngagement: currentEngagement * growthFactor,
      postsThisWeek: accountVideos.length,
      postsLastWeek: Math.max(1, accountVideos.length - Math.floor(Math.random() * 3)),
    };
  });

  return (
    <div className="p-6 space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">Analytics</h1>
          <p className="text-sm text-[#737373] mt-1">
            Track performance across all accounts and content
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium text-[#737373] bg-white border border-[#E5E5E3] rounded-xl hover:bg-[#F5F5F3] transition-colors">
            Last 7 Days
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-[#1A1A1A] rounded-xl hover:bg-[#2A2A2A] transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Performance Overview Cards */}
      <PerformanceOverview metrics={metrics} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GrowthTrendChart />
        </div>
        <EngagementPieChart
          likes={totalLikes}
          comments={totalComments}
          shares={totalShares}
          saves={totalSaves}
        />
      </div>

      {/* Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopPerformersChart accounts={accountPerformance} />
        <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
          <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#F5F5F3]">
              <span className="text-sm text-[#737373]">Average Views per Post</span>
              <span className="text-lg font-semibold text-[#1A1A1A]">
                {videos.length > 0 ? Math.floor(totalViews / videos.length).toLocaleString() : 0}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#F5F5F3]">
              <span className="text-sm text-[#737373]">Average Engagement Rate</span>
              <span className="text-lg font-semibold text-[#16A34A]">
                {avgEngagementRate.toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#F5F5F3]">
              <span className="text-sm text-[#737373]">Total Accounts Tracked</span>
              <span className="text-lg font-semibold text-[#1A1A1A]">{accounts.length}</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#F5F5F3]">
              <span className="text-sm text-[#737373]">Total Posts Analyzed</span>
              <span className="text-lg font-semibold text-[#1A1A1A]">{videos.length}</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#E8F0E8]">
              <span className="text-sm text-[#737373]">Week-over-Week Growth</span>
              <span className="text-lg font-semibold text-[#16A34A]">+23.5%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Performance Table */}
      <AccountPerformanceTable accounts={accountTableData} />

      {/* Audience Segments */}
      <AudienceSegments />
    </div>
  );
}




