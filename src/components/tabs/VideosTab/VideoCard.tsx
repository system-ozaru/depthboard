import React from "react";
import { Video } from "@/types/video";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PlatformIcon } from "@/components/shared/PlatformIcon";
import { formatDuration, formatNumber, formatRelativeTime } from "@/lib/formatters";
import { Eye, Heart, MessageCircle, MoreVertical, Play } from "lucide-react";

interface VideoCardProps {
  video: Video;
}

export const VideoCard = ({ video }: VideoCardProps) => {
  return (
    <Card noPadding className="group hover:border-[#D5D5D3] transition-all">
      <div className="relative aspect-[9/16] bg-[#F5F5F3] cursor-pointer rounded-t-2xl overflow-hidden">
        {/* Thumbnail */}
        {video.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={video.thumbnailUrl}
            alt={video.caption || 'Video thumbnail'}
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Hide broken image and show fallback
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#D5D5D3] bg-gradient-to-br from-[#FAFAF8] to-[#F5F5F3]">
            <Play className="w-12 h-12" />
          </div>
        )}
        
        {/* Overlays */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {video.viralityStatus === "viral" && (
            <Badge variant="viral">Viral</Badge>
          )}
          {video.viralityStatus === "outperforming" && (
            <Badge variant="outperforming">Hot</Badge>
          )}
        </div>

        <div className="absolute bottom-2 right-2">
          <span className="bg-[#1A1A1A]/80 backdrop-blur-sm text-white text-xs font-mono px-2 py-1 rounded-lg">
            {formatDuration(video.duration)}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#A3A3A3] to-[#737373] flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-[#1A1A1A] truncate">{video.account.username}</span>
                <PlatformIcon platform={video.platform} size="sm" />
              </div>
              <span className="text-xs text-[#A3A3A3]">{formatRelativeTime(video.postedAt)}</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
            <MoreVertical className="h-4 w-4 text-[#A3A3A3]" />
          </Button>
        </div>

        {/* Caption */}
        <p className="text-sm text-[#737373] line-clamp-2 min-h-[2.5em]">
          {video.caption}
        </p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 py-2 border-y border-[#E5E5E3]">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-[#A3A3A3]">
              <Eye className="h-3.5 w-3.5" />
              <span className="text-xs">Views</span>
            </div>
            <span className="text-sm font-semibold text-[#1A1A1A]">{formatNumber(video.metrics.views)}</span>
          </div>
          <div className="flex flex-col items-center border-l border-[#E5E5E3]">
            <div className="flex items-center gap-1 text-[#A3A3A3]">
              <Heart className="h-3.5 w-3.5" />
              <span className="text-xs">Likes</span>
            </div>
            <span className="text-sm font-semibold text-[#1A1A1A]">{formatNumber(video.metrics.likes)}</span>
          </div>
          <div className="flex flex-col items-center border-l border-[#E5E5E3]">
            <div className="flex items-center gap-1 text-[#A3A3A3]">
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="text-xs">Comms</span>
            </div>
            <span className="text-sm font-semibold text-[#1A1A1A]">{formatNumber(video.metrics.comments)}</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-[#A3A3A3]">Engagement</span>
            <span className="text-sm font-medium text-[#16A34A]">{video.metrics.engagementRate}%</span>
          </div>
          <Button variant="secondary" size="sm" className="h-8">
            View Analytics
          </Button>
        </div>
      </div>
    </Card>
  );
};
