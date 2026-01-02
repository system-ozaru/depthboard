"use client";

import React from "react";
import { Play, Eye, TrendingUp, Heart, MessageSquare } from "lucide-react";
import { PlatformIcon } from "@/components/shared/PlatformIcon";
import { formatNumber, formatRelativeTime } from "@/lib/formatters";
import { Video } from "@/types/video";

interface ViralVideosSectionProps {
  videos: Video[];
  onVideoClick?: (video: Video) => void;
}

const ViralVideoCard = ({ video, rank, onVideoClick }: { video: Video; rank: number; onVideoClick?: (video: Video) => void }) => {
  return (
    <div className="flex-shrink-0 w-[380px] p-4 rounded-2xl border border-[#E5E5E3] bg-white hover:border-[#D5D5D3] transition-all">
      <div className="flex gap-4">
        {/* Thumbnail */}
        <button 
          onClick={() => onVideoClick?.(video)}
          className="relative w-[140px] h-[200px] rounded-xl overflow-hidden bg-[#F5F5F3] flex-shrink-0 cursor-pointer group"
        >
          {video.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={video.thumbnailUrl}
              alt={video.caption || 'Video thumbnail'}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Hide broken image and show fallback
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FAFAF8] to-[#F5F5F3]">
              <Play className="h-8 w-8 text-[#D5D5D3]" />
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
            <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Play className="h-5 w-5 text-[#1A1A1A] fill-[#1A1A1A]" />
            </div>
          </div>
          {/* Rank Badge */}
          <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white text-sm font-bold">
            #{rank}
          </div>
        </button>

        {/* Details */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-[#1A1A1A]">@{video.account.username}</span>
            <PlatformIcon platform={video.platform} className="h-4 w-4" />
          </div>
          <p className="text-sm text-[#737373] mb-2 line-clamp-2">{video.caption}</p>
          <p className="text-xs text-[#A3A3A3] mb-3">{formatRelativeTime(video.postedAt)}</p>

          {/* Stats */}
          <div className="space-y-1.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[#737373]">
                <Eye className="h-3.5 w-3.5" /> Views
              </span>
              <span className="text-[#1A1A1A] font-medium">{formatNumber(video.metrics.views)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[#737373]">
                <Heart className="h-3.5 w-3.5" /> Likes
              </span>
              <span className="text-[#1A1A1A] font-medium">{formatNumber(video.metrics.likes)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[#737373]">
                <MessageSquare className="h-3.5 w-3.5" /> Comments
              </span>
              <span className="text-[#1A1A1A] font-medium">{formatNumber(video.metrics.comments)}</span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-[#E5E5E3]">
              <span className="flex items-center gap-1.5 text-[#737373]">
                <TrendingUp className="h-3.5 w-3.5" /> Engagement Rate
              </span>
              <span className="text-[#16A34A] font-medium">{video.metrics.engagementRate}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ViralVideosSection = ({ videos, onVideoClick }: ViralVideosSectionProps) => {
  if (videos.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6 text-center text-[#737373]">
        No viral videos found
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <h2 className="text-lg font-semibold text-[#1A1A1A] text-center mb-6">Most Viral Videos</h2>
      
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-2 px-2">
          {videos.map((video, index) => (
            <ViralVideoCard key={video.id} video={video} rank={index + 1} onVideoClick={onVideoClick} />
          ))}
        </div>
    </div>
  );
};
