"use client";

import React from "react";
import { Video } from "@/types/video";
import { Checkbox } from "@/components/ui/Checkbox";
import { PlatformIcon } from "@/components/shared/PlatformIcon";
import { formatNumber } from "@/lib/formatters";
import { MoreVertical, Play } from "lucide-react";

interface VideoTableViewProps {
  videos: Video[];
  visibleColumns: string[];
  onVideoClick?: (video: Video) => void;
}

export const VideoTableView = ({ videos, visibleColumns, onVideoClick }: VideoTableViewProps) => {
  const isColumnVisible = (col: string) => visibleColumns.includes(col);

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white overflow-x-auto">
      <table className="w-full">
        <thead className="bg-[#FAFAF8] border-b border-[#E5E5E3]">
          <tr>
            <th className="w-10 p-3">
              <Checkbox />
            </th>
            {isColumnVisible("account") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider">
                Account
              </th>
            )}
            {isColumnVisible("platform") && (
              <th className="px-3 py-3 text-center text-xs font-medium text-[#737373] uppercase tracking-wider">
                Platform
              </th>
            )}
            {isColumnVisible("thumbnail") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider">
                Thumbnail
              </th>
            )}
            {isColumnVisible("videoTitle") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider min-w-[300px]">
                Video Title
              </th>
            )}
            {isColumnVisible("views") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider">
                Views
              </th>
            )}
            {isColumnVisible("likes") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider">
                Likes
              </th>
            )}
            {isColumnVisible("comments") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider">
                Comments
              </th>
            )}
            {isColumnVisible("engagementRate") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider whitespace-nowrap">
                Engagement<br/>Rate
              </th>
            )}
            {isColumnVisible("viewsPerformance") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider whitespace-nowrap">
                Views Performance
              </th>
            )}
            {isColumnVisible("uploaded") && (
              <th className="px-3 py-3 text-left text-xs font-medium text-[#737373] uppercase tracking-wider">
                Uploaded
              </th>
            )}
            <th className="w-10 p-3">
              <button className="p-1 rounded hover:bg-[#F5F5F3]">
                <MoreVertical className="h-4 w-4 text-[#A3A3A3]" />
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {videos.map((video) => (
            <VideoTableRow 
              key={video.id} 
              video={video} 
              visibleColumns={visibleColumns}
              onVideoClick={onVideoClick}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

interface VideoTableRowProps {
  video: Video;
  visibleColumns: string[];
  onVideoClick?: (video: Video) => void;
}

const VideoTableRow = ({ video, visibleColumns, onVideoClick }: VideoTableRowProps) => {
  const isColumnVisible = (col: string) => visibleColumns.includes(col);
  
  // Calculate views performance
  const getViewsPerformance = () => {
    const multiplier = video.metrics.views / 10000; // Simplified calculation
    if (multiplier > 10) {
      return { text: `${multiplier.toFixed(1)}x more than usual`, isPositive: true };
    }
    return { text: "Less views than usual", isPositive: false };
  };

  const performance = getViewsPerformance();
  const isHighViews = video.metrics.views >= 1000000;

  return (
    <tr className="border-b border-[#E5E5E3] hover:bg-[#FAFAF8] transition-colors">
      <td className="w-10 p-3">
        <Checkbox />
      </td>
      
      {isColumnVisible("account") && (
        <td className="px-3 py-3">
          <span className="text-sm font-medium text-[#1A1A1A]">{video.account.username}</span>
        </td>
      )}
      
      {isColumnVisible("platform") && (
        <td className="px-3 py-3 text-center">
          <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F5F5F3]">
            <PlatformIcon platform={video.platform} className="w-4 h-4" />
          </div>
        </td>
      )}
      
      {isColumnVisible("thumbnail") && (
        <td className="px-3 py-3">
          <button 
            onClick={() => onVideoClick?.(video)}
            className="relative w-16 h-20 rounded-lg overflow-hidden bg-[#F5F5F3] flex-shrink-0 cursor-pointer group"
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
            ) : null}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
              <Play className="h-5 w-5 text-white fill-white" />
            </div>
          </button>
        </td>
      )}
      
      {isColumnVisible("videoTitle") && (
        <td className="px-3 py-3 max-w-[300px]">
          <button 
            onClick={() => onVideoClick?.(video)}
            className="text-left text-sm text-[#1A1A1A] line-clamp-2 hover:text-[#0095F6] transition-colors cursor-pointer"
          >
            {video.caption || "No caption"}
          </button>
        </td>
      )}
      
      {isColumnVisible("views") && (
        <td className="px-3 py-3">
          {isHighViews ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-sm font-medium">
              {formatNumber(video.metrics.views)}
            </span>
          ) : (
            <span className="text-sm text-[#1A1A1A]">{formatNumber(video.metrics.views)}</span>
          )}
        </td>
      )}
      
      {isColumnVisible("likes") && (
        <td className="px-3 py-3">
          <span className="text-sm text-[#1A1A1A]">{formatNumber(video.metrics.likes)}</span>
        </td>
      )}
      
      {isColumnVisible("comments") && (
        <td className="px-3 py-3">
          <span className="text-sm text-[#1A1A1A]">{formatNumber(video.metrics.comments)}</span>
        </td>
      )}
      
      {isColumnVisible("engagementRate") && (
        <td className="px-3 py-3">
          <span className="text-sm text-[#1A1A1A]">{video.metrics.engagementRate}%</span>
        </td>
      )}
      
      {isColumnVisible("viewsPerformance") && (
        <td className="px-3 py-3">
          {performance.isPositive ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-sm">
              {performance.text}
            </span>
          ) : (
            <span className="text-sm text-[#737373]">{performance.text}</span>
          )}
        </td>
      )}
      
      {isColumnVisible("uploaded") && (
        <td className="px-3 py-3">
          <span className="text-sm text-[#737373]">
            {new Date(video.postedAt).toLocaleDateString('en-CA')}
          </span>
        </td>
      )}
      
      <td className="w-10 p-3">
        <button className="p-1 rounded hover:bg-[#F5F5F3]">
          <MoreVertical className="h-4 w-4 text-[#A3A3A3]" />
        </button>
      </td>
    </tr>
  );
};

