"use client";

import React, { useState, useMemo } from "react";
import { TrendingUp, BarChart3, Download } from "lucide-react";
import { Video } from "@/types/video";

type TabType = "averages" | "by_day" | "upload_activity";

interface MetricRow {
  period: string;
  periodLabel: string;
  periodColor: string;
  avgViews: number;
  avgViewsGain: number;
  avgCommentsGain: number;
  avgLikesGain: number;
  avgVideosUploaded: number;
}

interface MetricsBreakdownProps {
  videos: Video[];
}

export const MetricsBreakdown = ({ videos }: MetricsBreakdownProps) => {
  const [activeTab, setActiveTab] = useState<TabType>("averages");

  const metricsData = useMemo(() => {
    const totalVideos = videos.length;
    const totalViews = videos.reduce((sum, v) => sum + v.metrics.views, 0);
    const totalLikes = videos.reduce((sum, v) => sum + v.metrics.likes, 0);
    const totalComments = videos.reduce((sum, v) => sum + v.metrics.comments, 0);

    // Estimate daily/weekly based on data range
    const daysOfData = 7; // Assuming 7 days of data
    const avgDailyViews = Math.round(totalViews / daysOfData);
    const avgDailyLikes = Math.round(totalLikes / daysOfData);
    const avgDailyComments = Math.round(totalComments / daysOfData);
    const avgDailyVideos = Math.round((totalVideos / daysOfData) * 10) / 10;

    const data: MetricRow[] = [
      {
        period: "D",
        periodLabel: "Daily Average",
        periodColor: "bg-[#3B82F6]",
        avgViews: Math.round(totalViews / totalVideos),
        avgViewsGain: avgDailyViews,
        avgCommentsGain: avgDailyComments,
        avgLikesGain: avgDailyLikes,
        avgVideosUploaded: avgDailyVideos,
      },
      {
        period: "W",
        periodLabel: "Weekly Average",
        periodColor: "bg-[#16A34A]",
        avgViews: totalViews,
        avgViewsGain: totalViews,
        avgCommentsGain: totalComments,
        avgLikesGain: totalLikes,
        avgVideosUploaded: totalVideos,
      },
    ];

    return data;
  }, [videos]);

  const tabs = [
    { id: "averages" as TabType, label: "Averages" },
    { id: "by_day" as TabType, label: "By Day" },
    { id: "upload_activity" as TabType, label: "Upload Activity" },
  ];

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className="inline-flex rounded-full bg-[#F5F5F3] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-white text-[#1A1A1A] shadow-sm"
                  : "text-[#737373] hover:text-[#1A1A1A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <h2 className="text-lg font-semibold text-[#1A1A1A]">Metrics Breakdown</h2>

        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E5E5E3] bg-white text-sm text-[#1A1A1A] hover:bg-[#F5F5F3] transition-all">
          <Download className="h-4 w-4" />
          Export Table Data
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-[#737373] uppercase tracking-wider">
              <th className="pb-4 font-medium">Period</th>
              <th className="pb-4 font-medium">Average Views</th>
              <th className="pb-4 font-medium">Total Views</th>
              <th className="pb-4 font-medium">Total Comments</th>
              <th className="pb-4 font-medium">Total Likes</th>
              <th className="pb-4 font-medium">Videos</th>
            </tr>
          </thead>
          <tbody>
            {metricsData.map((row) => (
              <tr key={row.period} className="border-t border-[#E5E5E3]">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-lg ${row.periodColor} flex items-center justify-center text-white text-xs font-bold`}>
                      {row.period}
                    </div>
                    <span className="text-[#1A1A1A]">{row.periodLabel}</span>
                  </div>
                </td>
                <td className="py-4">
                  <div className="text-[#1A1A1A] font-medium">{row.avgViews.toLocaleString()}</div>
                  <div className="text-xs text-[#A3A3A3]">avg views</div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-1 text-[#16A34A]">
                    <TrendingUp className="h-4 w-4" />
                    {row.avgViewsGain.toLocaleString()}
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-1 text-[#16A34A]">
                    <TrendingUp className="h-4 w-4" />
                    {row.avgCommentsGain.toLocaleString()}
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-1 text-[#16A34A]">
                    <TrendingUp className="h-4 w-4" />
                    {row.avgLikesGain.toLocaleString()}
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-1 text-[#16A34A]">
                    <BarChart3 className="h-4 w-4" />
                    {row.avgVideosUploaded}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
