"use client";

import React from "react";
import { Play, ArrowDown } from "lucide-react";
import { PlatformIcon } from "@/components/shared/PlatformIcon";
import { formatNumber, formatRelativeTime } from "@/lib/formatters";
import { Video } from "@/types/video";

interface VideoStatsProps {
  videos: Video[];
  onVideoClick?: (video: Video) => void;
}

export const VideoStats = ({ videos, onVideoClick }: VideoStatsProps) => {
  // Sort by views and take top 10
  const topVideos = [...videos]
    .sort((a, b) => b.metrics.views - a.metrics.views)
    .slice(0, 10);

  // Calculate average views for performance comparison
  const avgViews = videos.reduce((sum, v) => sum + v.metrics.views, 0) / videos.length;

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <span className="text-sm text-[#737373]">{videos.length} videos</span>
        <h2 className="text-lg font-semibold text-[#1A1A1A]">Video Stats</h2>
        <button className="px-4 py-2 rounded-full border border-[#E5E5E3] text-sm text-[#1A1A1A] hover:bg-[#F5F5F3] transition-all">
          See All Videos
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-[#737373] uppercase tracking-wider">
              <th className="pb-4 font-medium">Video</th>
              <th className="pb-4 font-medium">
                <div className="flex items-center gap-1 text-[#16A34A]">
                  Views <ArrowDown className="h-3 w-3" />
                </div>
              </th>
              <th className="pb-4 font-medium">Likes</th>
              <th className="pb-4 font-medium">Comments</th>
              <th className="pb-4 font-medium">Engagement Rate</th>
              <th className="pb-4 font-medium">Views Performance</th>
              <th className="pb-4 font-medium">Posted</th>
            </tr>
          </thead>
          <tbody>
            {topVideos.map((video) => {
              const performanceMultiplier = avgViews > 0 ? video.metrics.views / avgViews : 0;
              const performanceText = performanceMultiplier >= 1
                ? `${performanceMultiplier.toFixed(1)}x more than avg`
                : `${(1 / performanceMultiplier).toFixed(1)}x less than avg`;

              return (
                <tr key={video.id} className="border-t border-[#E5E5E3]">
                  {/* Video Info */}
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => onVideoClick?.(video)}
                        className="relative w-12 h-16 rounded-lg overflow-hidden bg-[#F5F5F3] flex-shrink-0 cursor-pointer group"
                      >
                        {video.thumbnailUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img 
                            src={video.thumbnailUrl} 
                            alt="" 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Play className="h-4 w-4 text-[#D5D5D3]" />
                          </div>
                        )}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                          <Play className="h-4 w-4 text-white fill-white" />
                        </div>
                      </button>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <PlatformIcon platform={video.platform} className="h-4 w-4" />
                          <span className="text-[#1A1A1A] font-medium">{video.account.username}</span>
                        </div>
                        <button 
                          onClick={() => onVideoClick?.(video)}
                          className="text-left text-sm text-[#737373] line-clamp-2 max-w-[250px] hover:text-[#0095F6] transition-colors cursor-pointer"
                        >
                          {video.caption || "No caption"}
                        </button>
                      </div>
                    </div>
                  </td>

                  {/* Views */}
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-sm font-medium">
                      {formatNumber(video.metrics.views)}
                    </span>
                  </td>

                  {/* Likes */}
                  <td className="py-4 text-[#1A1A1A]">{formatNumber(video.metrics.likes)}</td>

                  {/* Comments */}
                  <td className="py-4 text-[#1A1A1A]">{formatNumber(video.metrics.comments)}</td>

                  {/* Engagement Rate */}
                  <td className="py-4">
                    {video.metrics.engagementRate >= 10 ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-sm font-medium">
                        {video.metrics.engagementRate}%
                      </span>
                    ) : (
                      <span className="text-[#1A1A1A]">{video.metrics.engagementRate}%</span>
                    )}
                  </td>

                  {/* Views Performance */}
                  <td className="py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                      performanceMultiplier >= 1 
                        ? "bg-[#DCFCE7] text-[#166534]" 
                        : "bg-[#FEE2E2] text-[#991B1B]"
                    }`}>
                      {performanceText}
                    </span>
                  </td>

                  {/* Posted */}
                  <td className="py-4 text-[#737373] text-sm">{formatRelativeTime(video.postedAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
