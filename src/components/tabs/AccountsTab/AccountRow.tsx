import React from "react";
import { Account } from "@/types/account";
import { TableRow, TableCell } from "@/components/ui/DataTable";
import { Checkbox } from "@/components/ui/Checkbox";
import { PlatformIcon } from "@/components/shared/PlatformIcon";
import { PostingHeatmap } from "./PostingHeatmap";
import { formatNumber, formatRelativeTime } from "@/lib/formatters";
import Link from "next/link";

interface AccountRowProps {
  account: Account;
}

export const AccountRow = ({ account }: AccountRowProps) => {
  const isHighEngagement = account.stats.avgEngagementRate >= 10;
  const hasNoVideos = account.status === 'no_videos' || account.stats.videosTracked === 0;

  return (
    <TableRow className="border-[#E5E5E3] hover:bg-[#FAFAF8]">
      {/* Account */}
      <TableCell className="min-w-[200px]">
        <div className="flex items-center gap-3">
          <Checkbox />
          <div className="flex flex-col">
            <span className="font-medium text-[#1A1A1A]">{account.username}</span>
            <div className="flex gap-1 mt-0.5">
              {account.status === 'private' && (
                <span className="text-[10px] text-[#92400E] bg-[#FEF3C7] border border-[#FDE68A] px-1.5 py-0.5 rounded">Made Private</span>
              )}
              {account.status === 'no_videos' && (
                <span className="text-[10px] text-[#737373] bg-[#F5F5F3] border border-[#E5E5E3] px-1.5 py-0.5 rounded">No Videos Posted</span>
              )}
              {account.status === 'no_longer_exists' && (
                <span className="text-[10px] text-[#991B1B] bg-[#FEE2E2] border border-[#FECACA] px-1.5 py-0.5 rounded">No Longer Exists</span>
              )}
            </div>
          </div>
        </div>
      </TableCell>

      {/* Platform */}
      <TableCell className="text-center">
        <Link 
          href={account.profileUrl} 
          target="_blank" 
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F5F5F3] hover:bg-[#EBEBEB] transition-colors"
        >
          <PlatformIcon platform={account.platform} className="w-4 h-4" />
        </Link>
      </TableCell>

      {/* Outperforming Video Rate */}
      <TableCell className="text-center">
        {hasNoVideos ? (
          <span className="text-[#D5D5D3]">-</span>
        ) : account.stats.outperformingRate > 0 ? (
          <span className="text-[#1A1A1A]">{account.stats.outperformingRate}%</span>
        ) : (
          <span className="text-[#A3A3A3]">0%</span>
        )}
      </TableCell>

      {/* Amount of Videos Tracked */}
      <TableCell className="text-center">
        {hasNoVideos ? (
          <span className="text-[#D5D5D3]">0</span>
        ) : (
          <>
            <span className="text-[#1A1A1A]">{account.stats.videosTracked}</span>
            <span className="text-[#A3A3A3]">/ </span>
            <span className="text-[#A3A3A3]">{account.stats.totalVideosTracked}</span>
          </>
        )}
      </TableCell>

      {/* Total Views */}
      <TableCell className="text-right text-[#1A1A1A]">
        {hasNoVideos ? (
          <span className="text-[#D5D5D3]">-</span>
        ) : (
          formatNumber(account.stats.totalViews)
        )}
      </TableCell>

      {/* Total Likes */}
      <TableCell className="text-right text-[#1A1A1A]">
        {hasNoVideos ? (
          <span className="text-[#D5D5D3]">-</span>
        ) : (
          formatNumber(account.stats.totalLikes)
        )}
      </TableCell>

      {/* Total Comments */}
      <TableCell className="text-right text-[#1A1A1A]">
        {hasNoVideos ? (
          <span className="text-[#D5D5D3]">-</span>
        ) : (
          formatNumber(account.stats.totalComments)
        )}
      </TableCell>

      {/* Average Engagement Rate */}
      <TableCell className="text-center">
        {isHighEngagement ? (
          <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] text-sm font-medium">
            {account.stats.avgEngagementRate}%
          </span>
        ) : (
          <span className="text-[#1A1A1A]">{account.stats.avgEngagementRate}%</span>
        )}
      </TableCell>

      {/* Average Video Views */}
      <TableCell className="text-right text-[#1A1A1A]">
        {hasNoVideos ? (
          <span className="text-[#D5D5D3]">-</span>
        ) : (
          formatNumber(account.stats.avgVideoViews)
        )}
      </TableCell>

      {/* Posts Last Week */}
      <TableCell className="min-w-[240px]">
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-0.5">
            {account.postsLastWeek === 0 && (
              <span className="text-[10px] text-[#A3A3A3]">No posts last week</span>
            )}
            <PostingHeatmap activity={account.weeklyActivity} />
          </div>
          
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-baseline gap-0.5">
              <span className={account.postsLastWeek > 0 ? "font-semibold text-[#16A34A]" : "text-[#A3A3A3]"}>
                {account.postsLastWeek}
              </span>
              <span className="text-[#A3A3A3]">in week</span>
            </div>
            <div className="flex items-baseline gap-0.5">
              <span className={account.postsPerDay > 0 ? "font-semibold text-[#16A34A]" : "text-[#A3A3A3]"}>
                {account.postsPerDay.toFixed(1)}
              </span>
              <span className="text-[#A3A3A3]">/day</span>
            </div>
          </div>
        </div>
      </TableCell>

      {/* Last Tracked */}
      <TableCell className="text-right text-[#737373] text-sm whitespace-nowrap">
        {formatRelativeTime(account.lastTracked)}
      </TableCell>

      {/* Empty cell for plus column */}
      <TableCell className="w-[40px]" />
    </TableRow>
  );
};
