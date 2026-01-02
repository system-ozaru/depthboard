"use client";

import React, { useState } from "react";
import { OwnedAccount, ScheduledPostFromDB } from "@/services/manageDataService";
import { formatNumber } from "@/lib/formatters";
import { FaInstagram } from "react-icons/fa";
import { CheckCircle2, ExternalLink, Calendar, ChevronDown, Play, Clock, CalendarDays, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { getProxiedImageUrl } from "@/lib/imageProxy";
import { VideoPreviewModal } from "./VideoPreviewModal";

interface AccountsOverviewProps {
  accounts: OwnedAccount[];
  scheduledPosts: ScheduledPostFromDB[];
  onReschedule?: (postId: string, newDateTime: Date) => void;
}

// Reschedule Modal Component
const RescheduleModal = ({ 
  post, 
  onClose, 
  onSave 
}: { 
  post: ScheduledPostFromDB; 
  onClose: () => void; 
  onSave: (date: Date) => void;
}) => {
  const currentDate = new Date(post.scheduledFor);
  const [selectedDate, setSelectedDate] = useState(currentDate.toISOString().split('T')[0]);
  const [selectedHour, setSelectedHour] = useState(currentDate.getHours());
  const [selectedMinute, setSelectedMinute] = useState(currentDate.getMinutes());

  const handleSave = () => {
    const newDate = new Date(selectedDate);
    newDate.setHours(selectedHour, selectedMinute, 0, 0);
    
    // Don't allow scheduling in the past
    if (newDate < new Date()) {
      alert("Cannot schedule in the past");
      return;
    }
    
    onSave(newDate);
    onClose();
  };

  // Get min date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#E5E5E3]">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#1A1A1A]" />
            <h3 className="font-semibold text-[#1A1A1A]">Reschedule Post</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#F5F5F3] transition-colors"
          >
            <X className="h-5 w-5 text-[#737373]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Post Preview */}
          <div className="flex gap-3 p-3 bg-[#FAFAF8] rounded-xl">
            {post.thumbnailUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={getProxiedImageUrl(post.thumbnailUrl) || post.thumbnailUrl}
                alt=""
                className="w-16 h-24 rounded-lg object-cover"
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[#737373]">{post.accountUsername}</p>
              <p className="text-sm text-[#1A1A1A] line-clamp-3 mt-1">{post.caption}</p>
            </div>
          </div>

          {/* Current Schedule */}
          <div className="text-sm">
            <span className="text-[#737373]">Currently scheduled: </span>
            <span className="font-medium text-[#1A1A1A]">
              {currentDate.toLocaleDateString("en-US", { 
                weekday: "short", 
                month: "short", 
                day: "numeric",
                hour: "numeric",
                minute: "2-digit"
              })}
            </span>
          </div>

          {/* Date Picker */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1A1A1A]">New Date</label>
            <input
              type="date"
              value={selectedDate}
              min={today}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-[#E5E5E3] rounded-lg text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Time Picker */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#1A1A1A]">New Time</label>
            <div className="flex gap-2">
              <select
                value={selectedHour}
                onChange={(e) => setSelectedHour(parseInt(e.target.value))}
                className="flex-1 px-3 py-2 border border-[#E5E5E3] rounded-lg text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Array.from({ length: 24 }, (_, i) => (
                  <option key={i} value={i}>
                    {i.toString().padStart(2, '0')}:00 {i < 12 ? 'AM' : 'PM'}
                  </option>
                ))}
              </select>
              <select
                value={selectedMinute}
                onChange={(e) => setSelectedMinute(parseInt(e.target.value))}
                className="w-24 px-3 py-2 border border-[#E5E5E3] rounded-lg text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {[0, 15, 30, 45].map((m) => (
                  <option key={m} value={m}>{m.toString().padStart(2, '0')}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-4 border-t border-[#E5E5E3] bg-[#FAFAF8]">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-[#E5E5E3] rounded-lg text-sm font-medium text-[#737373] hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-[#1A1A1A] rounded-lg text-sm font-medium text-white hover:bg-[#333] transition-colors"
          >
            Save Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

export const AccountsOverview = ({ 
  accounts, 
  scheduledPosts,
  onReschedule
}: AccountsOverviewProps) => {
  const [expandedAccount, setExpandedAccount] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<ScheduledPostFromDB | null>(null);
  const [reschedulePost, setReschedulePost] = useState<ScheduledPostFromDB | null>(null);

  const totalPosts = accounts.reduce((sum, acc) => sum + acc.postCount, 0);
  const totalLikes = accounts.reduce((sum, acc) => sum + acc.totalLikes, 0);
  const totalViews = accounts.reduce((sum, acc) => sum + acc.totalViews, 0);
  
  // Only count scheduled (future) posts
  const upcomingPosts = scheduledPosts.filter(p => p.status === "scheduled");
  const scheduledCount = upcomingPosts.length;

  const getUpcomingPostsForAccount = (username: string) => {
    return scheduledPosts
      .filter(p => p.accountUsername === `@${username}` && p.status === "scheduled")
      .sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime());
  };

  const toggleAccount = (username: string) => {
    setExpandedAccount(expandedAccount === username ? null : username);
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Group posts by date
  const groupPostsByDate = (posts: ScheduledPostFromDB[]) => {
    const groups: { date: string; label: string; posts: ScheduledPostFromDB[] }[] = [];
    
    posts.forEach(post => {
      const postDate = new Date(post.scheduledFor);
      const dateKey = postDate.toDateString();
      const dateLabel = postDate.toLocaleDateString("en-US", { 
        weekday: "short", 
        month: "short", 
        day: "numeric" 
      });
      
      const existingGroup = groups.find(g => g.date === dateKey);
      if (existingGroup) {
        existingGroup.posts.push(post);
      } else {
        groups.push({ date: dateKey, label: dateLabel, posts: [post] });
      }
    });
    
    return groups;
  };

  return (
    <div className="space-y-4">
      {/* Summary Row */}
      <div className="flex items-center gap-6 text-sm flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-[#737373]">Accounts:</span>
          <span className="font-semibold text-[#1A1A1A]">{accounts.length}</span>
        </div>
        <div className="w-px h-4 bg-[#E5E5E3]" />
        <div className="flex items-center gap-2">
          <span className="text-[#737373]">Total Posts:</span>
          <span className="font-semibold text-[#1A1A1A]">{formatNumber(totalPosts)}</span>
        </div>
        <div className="w-px h-4 bg-[#E5E5E3]" />
        <div className="flex items-center gap-2">
          <span className="text-[#737373]">Total Views:</span>
          <span className="font-semibold text-[#1A1A1A]">{formatNumber(totalViews)}</span>
        </div>
        <div className="w-px h-4 bg-[#E5E5E3]" />
        <div className="flex items-center gap-2">
          <span className="text-[#737373]">Total Likes:</span>
          <span className="font-semibold text-[#1A1A1A]">{formatNumber(totalLikes)}</span>
        </div>
        <div className="w-px h-4 bg-[#E5E5E3]" />
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#737373]" />
          <span className="text-[#737373]">Upcoming:</span>
          <span className="font-semibold text-[#1A1A1A]">{scheduledCount} posts</span>
        </div>
      </div>

      {/* Accounts Table */}
      <div className="bg-white rounded-xl border border-[#E5E5E3] overflow-hidden">
        <table className="w-full table-fixed">
          <thead>
            <tr className="border-b border-[#E5E5E3] bg-[#FAFAF8]">
              <th className="text-left text-xs font-medium text-[#737373] uppercase tracking-wider px-4 py-3">Account</th>
              <th className="text-left text-xs font-medium text-[#737373] uppercase tracking-wider px-4 py-3">Platform</th>
              <th className="text-right text-xs font-medium text-[#737373] uppercase tracking-wider px-4 py-3">Posts</th>
              <th className="text-right text-xs font-medium text-[#737373] uppercase tracking-wider px-4 py-3">Views</th>
              <th className="text-right text-xs font-medium text-[#737373] uppercase tracking-wider px-4 py-3">Likes</th>
              <th className="text-right text-xs font-medium text-[#737373] uppercase tracking-wider px-4 py-3">Eng. Rate</th>
              <th className="text-right text-xs font-medium text-[#737373] uppercase tracking-wider px-4 py-3">Upcoming</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => {
              const upcomingForAccount = getUpcomingPostsForAccount(account.username);
              const isExpanded = expandedAccount === account.username;

              return (
                <React.Fragment key={account.username}>
                  {/* Main Row */}
                  <tr 
                    className={cn(
                      "border-b border-[#E5E5E3] last:border-0 transition-colors cursor-pointer",
                      isExpanded ? "bg-[#F5F5F3]" : "hover:bg-[#FAFAF8]"
                    )}
                    onClick={() => upcomingForAccount.length > 0 && toggleAccount(account.username)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {account.avatarUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img 
                            src={account.avatarUrl} 
                            alt={account.displayName}
                            className="w-9 h-9 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-[#F5F5F3] flex items-center justify-center text-sm font-semibold text-[#1A1A1A]">
                            {account.displayName.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-medium text-[#1A1A1A]">{account.displayName}</span>
                            {account.isVerified && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-blue-500 fill-blue-500/20" />
                            )}
                          </div>
                          <span className="text-xs text-[#737373]">@{account.username}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white">
                        <FaInstagram className="h-4 w-4" />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-[#1A1A1A]">{account.postCount}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="font-medium text-[#1A1A1A]">{formatNumber(account.totalViews)}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-[#1A1A1A]">{formatNumber(account.totalLikes)}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={cn(
                        "font-medium",
                        account.avgEngagement >= 5 ? "text-green-600" : "text-[#1A1A1A]"
                      )}>
                        {account.avgEngagement}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {upcomingForAccount.length > 0 ? (
                        <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-sm font-medium">
                          {upcomingForAccount.length}
                        </span>
                      ) : (
                        <span className="text-[#A3A3A3]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {upcomingForAccount.length > 0 && (
                          <ChevronDown 
                            className={cn(
                              "h-4 w-4 text-[#737373] transition-transform",
                              isExpanded && "rotate-180"
                            )} 
                          />
                        )}
                        <a 
                          href={`https://instagram.com/${account.username}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg hover:bg-[#E5E5E3] transition-colors inline-block"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="h-4 w-4 text-[#A3A3A3]" />
                        </a>
                      </div>
                    </td>
                  </tr>

                  {/* Expanded Row - Upcoming Posts */}
                  {isExpanded && upcomingForAccount.length > 0 && (
                    <tr>
                      <td 
                        colSpan={8} 
                        className="bg-[#FAFAF8] border-b border-[#E5E5E3] p-0"
                        style={{ maxWidth: 0 }}
                      >
                        <div className="py-4 overflow-hidden">
                          <div className="flex items-center justify-between mb-3 px-4">
                            <h4 className="text-sm font-medium text-[#1A1A1A]">
                              Upcoming Posts ({upcomingForAccount.length})
                            </h4>
                            <span className="text-xs text-[#737373]">
                              Click calendar icon to reschedule • Scroll to see more →
                            </span>
                          </div>
                          
                          {/* Horizontal Scrollable Posts - Grouped by Date */}
                          <div 
                            className="flex gap-4 pb-2 px-4 overflow-x-scroll"
                            style={{ 
                              scrollbarWidth: 'thin',
                              WebkitOverflowScrolling: 'touch'
                            }}
                          >
                            {groupPostsByDate(upcomingForAccount).map((group) => (
                              <div key={group.date} className="flex-shrink-0">
                                {/* Date Header */}
                                <div className="flex items-center gap-2 mb-2 sticky top-0">
                                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#1A1A1A] rounded-full">
                                    <Calendar className="h-3 w-3 text-white" />
                                    <span className="text-xs font-medium text-white">{group.label}</span>
                                    <span className="text-xs text-white/60">({group.posts.length})</span>
                                  </div>
                                </div>
                                
                                {/* Posts for this date */}
                                <div className="flex gap-2">
                                  {group.posts.map((post) => (
                                    <div
                                      key={post.id}
                                      className="flex-shrink-0 w-36 bg-white rounded-xl border border-[#E5E5E3] overflow-hidden hover:shadow-lg hover:border-[#C5C5C3] transition-all group relative"
                                    >
                                      {/* Reschedule Button */}
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setReschedulePost(post);
                                        }}
                                        className="absolute top-1.5 left-1.5 p-1.5 bg-black/60 hover:bg-blue-600 rounded-lg z-10 transition-colors"
                                        title="Reschedule"
                                      >
                                        <CalendarDays className="h-3.5 w-3.5 text-white" />
                                      </button>
                                      
                                      {/* Thumbnail */}
                                      <div 
                                        className="relative aspect-[9/16] bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden cursor-pointer"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setSelectedPost(post);
                                        }}
                                      >
                                        {post.thumbnailUrl ? (
                                          <>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img 
                                              src={getProxiedImageUrl(post.thumbnailUrl) || post.thumbnailUrl} 
                                              alt="" 
                                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                              onError={(e) => {
                                                e.currentTarget.style.display = 'none';
                                              }}
                                            />
                                            {post.type === "Video" && (
                                              <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors">
                                                <div className="w-9 h-9 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                  <Play className="h-4 w-4 text-white fill-white ml-0.5" />
                                                </div>
                                              </div>
                                            )}
                                          </>
                                        ) : (
                                          <div className="w-full h-full flex items-center justify-center">
                                            <Play className="h-6 w-6 text-gray-300" />
                                          </div>
                                        )}

                                        {/* Video badge */}
                                        {post.type === "Video" && (
                                          <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-black/60 rounded text-[9px] text-white">
                                            Video
                                          </div>
                                        )}
                                        
                                        {/* Time badge */}
                                        <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1 px-1.5 py-0.5 bg-black/60 rounded text-[10px] text-white">
                                          <Clock className="h-2.5 w-2.5" />
                                          {formatTime(post.scheduledFor)}
                                        </div>
                                      </div>

                                      {/* Caption Preview */}
                                      <div className="p-2">
                                        <p className="text-[11px] text-[#737373] line-clamp-2 leading-tight">
                                          {post.caption}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Video Preview Modal */}
      {selectedPost && (
        <VideoPreviewModal 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
        />
      )}

      {/* Reschedule Modal */}
      {reschedulePost && (
        <RescheduleModal
          post={reschedulePost}
          onClose={() => setReschedulePost(null)}
          onSave={(newDate) => {
            onReschedule?.(reschedulePost.id, newDate);
            setReschedulePost(null);
          }}
        />
      )}
    </div>
  );
};
