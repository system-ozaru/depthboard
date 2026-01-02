"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ScheduledPostFromDB } from "@/services/manageDataService";
import { ChevronLeft, ChevronRight, Play, Image as ImageIcon, Check, Flame, Snowflake, X, Eye, Heart, MessageCircle, TrendingUp } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/formatters";
import { getProxiedImageUrl } from "@/lib/imageProxy";
import { VideoPreviewModal } from "./VideoPreviewModal";

interface ScheduleCalendarProps {
  scheduledPosts: ScheduledPostFromDB[];
}

// Animated counter component
const AnimatedCounter = ({ 
  value, 
  duration = 1500,
  prefix = "",
  suffix = ""
}: { 
  value: number; 
  duration?: number;
  prefix?: string;
  suffix?: string;
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    setDisplayValue(0);
    setIsAnimating(true);
    
    const startTime = Date.now();
    const startValue = 0;
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (value - startValue) * easeOutQuart);
      
      setDisplayValue(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);

  return (
    <span className={cn(
      "tabular-nums transition-colors",
      isAnimating && "text-blue-600"
    )}>
      {prefix}{formatNumber(displayValue)}{suffix}
    </span>
  );
};

// Post detail modal with animated stats
const PostDetailModal = ({ 
  post, 
  onClose,
  performanceRank 
}: { 
  post: ScheduledPostFromDB; 
  onClose: () => void;
  performanceRank: "hot" | "worst" | "normal";
}) => {
  const isPosted = post.status === "posted";
  
  return (
    <div 
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#E5E5E3]">
          <div className="flex items-center gap-3">
            {post.accountAvatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={post.accountAvatarUrl} 
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center text-white">
                <FaInstagram className="h-5 w-5" />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#1A1A1A]">{post.accountUsername}</span>
                {performanceRank === "hot" && (
                  <span className="flex items-center gap-1 px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full text-xs font-medium">
                    <Flame className="h-3 w-3" />
                    Hot
                  </span>
                )}
                {performanceRank === "worst" && (
                  <span className="flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-600 rounded-full text-xs font-medium">
                    <Snowflake className="h-3 w-3" />
                    Low
                  </span>
                )}
              </div>
              <span className="text-xs text-[#737373]">
                {new Date(post.scheduledFor).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit"
                })}
              </span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F5F5F3] transition-colors"
          >
            <X className="h-5 w-5 text-[#737373]" />
          </button>
        </div>

        {/* Thumbnail */}
        <div className="relative aspect-[9/16] max-h-[300px] bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
          {post.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img 
              src={getProxiedImageUrl(post.thumbnailUrl) || post.thumbnailUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Play className="h-12 w-12 text-gray-400" />
            </div>
          )}
          
          {/* Performance overlay */}
          {performanceRank === "hot" && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full text-white text-sm font-bold shadow-lg">
              <Flame className="h-4 w-4" />
              Top Performer
            </div>
          )}
          {performanceRank === "worst" && (
            <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full text-white text-sm font-bold shadow-lg">
              <Snowflake className="h-4 w-4" />
              Needs Improvement
            </div>
          )}
        </div>

        {/* Stats with animated counters */}
        {isPosted && (
          <div className="p-4 bg-[#FAFAF8] border-t border-[#E5E5E3]">
            <h4 className="text-sm font-medium text-[#1A1A1A] mb-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Performance Metrics
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl p-3 border border-[#E5E5E3]">
                <div className="flex items-center gap-2 text-[#737373] mb-1">
                  <Eye className="h-4 w-4" />
                  <span className="text-xs">Views</span>
                </div>
                <div className="text-xl font-bold text-[#1A1A1A]">
                  <AnimatedCounter value={post.views} duration={1200} />
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 border border-[#E5E5E3]">
                <div className="flex items-center gap-2 text-[#737373] mb-1">
                  <Heart className="h-4 w-4" />
                  <span className="text-xs">Likes</span>
                </div>
                <div className="text-xl font-bold text-[#1A1A1A]">
                  <AnimatedCounter value={post.likes} duration={1400} />
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 border border-[#E5E5E3]">
                <div className="flex items-center gap-2 text-[#737373] mb-1">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-xs">Comments</span>
                </div>
                <div className="text-xl font-bold text-[#1A1A1A]">
                  <AnimatedCounter value={post.comments} duration={1600} />
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 border border-[#E5E5E3]">
                <div className="flex items-center gap-2 text-[#737373] mb-1">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-xs">Engagement</span>
                </div>
                <div className={cn(
                  "text-xl font-bold",
                  post.engagement >= 8 ? "text-green-600" : 
                  post.engagement >= 5 ? "text-[#1A1A1A]" : "text-orange-500"
                )}>
                  <AnimatedCounter value={post.engagement * 10} duration={1800} suffix="%" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Caption */}
        <div className="p-4 border-t border-[#E5E5E3]">
          <p className="text-sm text-[#737373] line-clamp-3">{post.caption}</p>
        </div>
      </div>
    </div>
  );
};

export const ScheduleCalendar = ({ scheduledPosts }: ScheduleCalendarProps) => {
  const [currentDate, setCurrentDate] = useState(new Date()); // Start at current month
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedPost, setSelectedPost] = useState<ScheduledPostFromDB | null>(null);
  const [detailPost, setDetailPost] = useState<ScheduledPostFromDB | null>(null);
  
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  // Calculate hot and worst posts from all posted content
  const { hotPostIds, worstPostIds } = useMemo(() => {
    const postedPosts = scheduledPosts.filter(p => p.status === "posted");
    if (postedPosts.length < 3) return { hotPostIds: new Set<string>(), worstPostIds: new Set<string>() };
    
    // Sort by engagement
    const sortedByEngagement = [...postedPosts].sort((a, b) => b.engagement - a.engagement);
    
    // Top 10% are hot, bottom 10% are worst
    const hotCount = Math.max(1, Math.floor(postedPosts.length * 0.1));
    const worstCount = Math.max(1, Math.floor(postedPosts.length * 0.1));
    
    const hotPostIds = new Set(sortedByEngagement.slice(0, hotCount).map(p => p.id));
    const worstPostIds = new Set(sortedByEngagement.slice(-worstCount).map(p => p.id));
    
    return { hotPostIds, worstPostIds };
  }, [scheduledPosts]);

  const getPerformanceRank = (postId: string): "hot" | "worst" | "normal" => {
    if (hotPostIds.has(postId)) return "hot";
    if (worstPostIds.has(postId)) return "worst";
    return "normal";
  };
  
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    return { daysInMonth, startingDay };
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentDate);
  
  const getPostsForDay = (day: number) => {
    const targetDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return scheduledPosts.filter(post => {
      const postDate = new Date(post.scheduledFor);
      return (
        postDate.getDate() === targetDate.getDate() &&
        postDate.getMonth() === targetDate.getMonth() &&
        postDate.getFullYear() === targetDate.getFullYear()
      );
    });
  };

  const getPostsForSelectedDate = () => {
    if (!selectedDate) return [];
    return scheduledPosts.filter(post => {
      const postDate = new Date(post.scheduledFor);
      return (
        postDate.getDate() === selectedDate.getDate() &&
        postDate.getMonth() === selectedDate.getMonth() &&
        postDate.getFullYear() === selectedDate.getFullYear()
      );
    });
  };

  const getAccountCounts = () => {
    const counts: Record<string, { count: number; avatarUrl: string }> = {};
    scheduledPosts.forEach(post => {
      if (!counts[post.accountUsername]) {
        counts[post.accountUsername] = { count: 0, avatarUrl: post.accountAvatarUrl };
      }
      counts[post.accountUsername].count++;
    });
    return counts;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const isPastDay = (day: number) => {
    const today = new Date();
    const targetDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    today.setHours(0, 0, 0, 0);
    return targetDate < today;
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      day === selectedDate.getDate() &&
      currentDate.getMonth() === selectedDate.getMonth() &&
      currentDate.getFullYear() === selectedDate.getFullYear()
    );
  };

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
    setSelectedDate(null);
  };

  const handleDayClick = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newDate);
  };

  const monthYear = currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const accountCounts = getAccountCounts();
  const selectedPosts = getPostsForSelectedDate();

  // Calendar grid
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < startingDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold text-[#1A1A1A]">Content Schedule</h2>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-orange-600">
              <Flame className="h-3 w-3" /> Hot performers
            </span>
            <span className="flex items-center gap-1 text-blue-600">
              <Snowflake className="h-3 w-3" /> Low performers
            </span>
          </div>
        </div>
        
        {/* Account Summary with Avatars */}
        <div className="flex items-center gap-4 flex-wrap">
          {Object.entries(accountCounts).slice(0, 5).map(([account, data]) => (
            <div key={account} className="flex items-center gap-2">
              {data.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={data.avatarUrl} 
                  alt={account}
                  className="w-6 h-6 rounded-full object-cover"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-[#F5F5F3] flex items-center justify-center text-xs font-medium">
                  {account.charAt(1).toUpperCase()}
                </div>
              )}
              <span className="text-sm text-[#737373]">{data.count} posts</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E5E3] overflow-hidden">
        {/* Calendar Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E5E3]">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-1.5 rounded-lg hover:bg-[#F5F5F3] transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-[#737373]" />
          </button>
          <span className="font-medium text-[#1A1A1A]">{monthYear}</span>
          <button
            onClick={() => navigateMonth(1)}
            className="p-1.5 rounded-lg hover:bg-[#F5F5F3] transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-[#737373]" />
          </button>
        </div>

        {/* Days of Week */}
        <div className="grid grid-cols-7 border-b border-[#E5E5E3]">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center text-xs font-medium text-[#737373] py-2 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7">
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="h-24 border-b border-r border-[#E5E5E3]" />;
            }

            const posts = getPostsForDay(day);
            const today = isToday(day);
            const selected = isSelected(day);
            const isPast = isPastDay(day);
            
            // Check if day has hot or worst posts
            const hasHotPost = posts.some(p => hotPostIds.has(p.id));
            const hasWorstPost = posts.some(p => worstPostIds.has(p.id));

            return (
              <div
                key={day}
                onClick={() => handleDayClick(day)}
                className={cn(
                  "h-24 border-b border-r border-[#E5E5E3] p-2 cursor-pointer transition-colors relative",
                  selected ? "bg-[#F5F5F3]" : "hover:bg-[#FAFAF8]",
                  isPast && "bg-[#FAFAF8]/50"
                )}
              >
                <div className="flex items-start justify-between">
                  <span className={cn(
                    "inline-flex items-center justify-center w-7 h-7 rounded-full text-sm",
                    today ? "bg-[#1A1A1A] text-white font-medium" : 
                    isPast ? "text-[#A3A3A3]" : "text-[#1A1A1A]"
                  )}>
                    {day}
                  </span>
                  <div className="flex items-center gap-1">
                    {hasHotPost && (
                      <Flame className="h-4 w-4 text-orange-500" />
                    )}
                    {hasWorstPost && (
                      <Snowflake className="h-4 w-4 text-blue-400" />
                    )}
                    {posts.length > 0 && (
                      <span className={cn(
                        "text-xs font-medium px-1.5 py-0.5 rounded",
                        isPast ? "bg-[#E5E5E3] text-[#737373]" : "bg-[#F5F5F3] text-[#737373]"
                      )}>
                        {posts.length}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Post indicators with avatars */}
                {posts.length > 0 && (
                  <div className="flex items-center gap-1 mt-2 flex-wrap">
                    {posts.slice(0, 4).map((post, i) => {
                      const rank = getPerformanceRank(post.id);
                      return (
                        <div
                          key={i}
                          className={cn(
                            "relative",
                            post.status === "posted" && rank === "normal" && "opacity-50 grayscale"
                          )}
                        >
                          {post.accountAvatarUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img 
                              src={post.accountAvatarUrl} 
                              alt=""
                              className={cn(
                                "w-6 h-6 rounded-full object-cover border-2 shadow-sm",
                                rank === "hot" ? "border-orange-400" :
                                rank === "worst" ? "border-blue-400" : "border-white"
                              )}
                            />
                          ) : (
                            <div className={cn(
                              "w-6 h-6 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center text-white border-2 shadow-sm",
                              rank === "hot" ? "border-orange-400" :
                              rank === "worst" ? "border-blue-400" : "border-white"
                            )}>
                              <FaInstagram className="h-3 w-3" />
                            </div>
                          )}
                          {post.status === "posted" && rank === "normal" && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full flex items-center justify-center border border-white">
                              <Check className="h-2 w-2 text-white" />
                            </div>
                          )}
                          {rank === "hot" && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-orange-500 rounded-full flex items-center justify-center border border-white">
                              <Flame className="h-2 w-2 text-white" />
                            </div>
                          )}
                          {rank === "worst" && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-blue-400 rounded-full flex items-center justify-center border border-white">
                              <Snowflake className="h-2 w-2 text-white" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {posts.length > 4 && (
                      <span className="text-xs text-[#737373]">+{posts.length - 4}</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Date Posts */}
        {selectedDate && selectedPosts.length > 0 && (
          <div className="border-t border-[#E5E5E3] p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-[#1A1A1A]">
                {selectedDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </h3>
              <div className="flex items-center gap-3">
                {selectedPosts.some(p => p.status === "posted") && (
                  <span className="text-xs text-[#737373]">
                    {selectedPosts.filter(p => p.status === "posted").length} posted
                  </span>
                )}
                {selectedPosts.some(p => p.status === "scheduled") && (
                  <span className="text-xs text-[#737373]">
                    {selectedPosts.filter(p => p.status === "scheduled").length} scheduled
                  </span>
                )}
              </div>
            </div>
            
            {/* Horizontal Scrollable Posts */}
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4">
              {selectedPosts.map((post) => {
                const time = new Date(post.scheduledFor).toLocaleTimeString("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                });
                const isPosted = post.status === "posted";
                const rank = getPerformanceRank(post.id);

                return (
                  <div
                    key={post.id}
                    onClick={() => isPosted ? setDetailPost(post) : setSelectedPost(post)}
                    className={cn(
                      "flex-shrink-0 w-72 rounded-xl overflow-hidden cursor-pointer transition-all border-2",
                      rank === "hot" ? "border-orange-400 shadow-lg shadow-orange-100" :
                      rank === "worst" ? "border-blue-400 shadow-lg shadow-blue-100" :
                      isPosted 
                        ? "bg-[#F5F5F3] border-[#E5E5E3] opacity-75" 
                        : "bg-[#FAFAF8] border-[#E5E5E3] hover:bg-[#F5F5F3]"
                    )}
                  >
                    {/* Video Thumbnail */}
                    <div className={cn(
                      "relative aspect-video bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden",
                      isPosted && rank === "normal" && "grayscale-[30%]"
                    )}>
                      {post.thumbnailUrl ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img 
                            src={getProxiedImageUrl(post.thumbnailUrl) || post.thumbnailUrl} 
                            alt="" 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                          {post.type === "Video" && !isPosted && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center">
                                <Play className="h-5 w-5 text-white fill-white" />
                              </div>
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          {post.type === "Video" ? (
                            <Play className="h-8 w-8 text-gray-400" />
                          ) : (
                            <ImageIcon className="h-8 w-8 text-gray-400" />
                          )}
                        </div>
                      )}
                      
                      {/* Status/Performance badge */}
                      {rank === "hot" ? (
                        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-orange-500 to-red-500 rounded text-[10px] text-white font-bold">
                          <Flame className="h-3 w-3" />
                          🔥 Hot
                        </div>
                      ) : rank === "worst" ? (
                        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded text-[10px] text-white font-bold">
                          <Snowflake className="h-3 w-3" />
                          ❄️ Low
                        </div>
                      ) : isPosted ? (
                        <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-green-500 rounded text-[10px] text-white font-medium">
                          <Check className="h-3 w-3" />
                          Posted
                        </div>
                      ) : (
                        <div className="absolute top-2 left-2 w-6 h-6 rounded flex items-center justify-center bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white">
                          <FaInstagram className="h-3 w-3" />
                        </div>
                      )}
                      
                      {post.type === "Video" && !isPosted && (
                        <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/70 rounded text-[10px] text-white">
                          Video
                        </div>
                      )}
                      
                      {/* Click hint for posted */}
                      {isPosted && (
                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 rounded text-[9px] text-white">
                          Click for stats
                        </div>
                      )}
                    </div>

                    <div className="p-3">
                      {/* Account Info */}
                      <div className="flex items-center gap-2 mb-2">
                        {post.accountAvatarUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img 
                            src={post.accountAvatarUrl} 
                            alt=""
                            className={cn(
                              "w-6 h-6 rounded-full object-cover",
                              isPosted && rank === "normal" && "grayscale-[30%]"
                            )}
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-[#E5E5E3] flex items-center justify-center text-xs font-medium text-[#1A1A1A]">
                            {post.accountUsername.charAt(1).toUpperCase()}
                          </div>
                        )}
                        <span className="text-sm font-medium text-[#1A1A1A] truncate">{post.accountUsername}</span>
                        {rank === "hot" && (
                          <span className="text-xs text-orange-600 font-medium">{post.engagement}% eng</span>
                        )}
                        {rank === "worst" && (
                          <span className="text-xs text-blue-500 font-medium">{post.engagement}% eng</span>
                        )}
                      </div>

                      {/* Caption */}
                      <p className="text-sm text-[#737373] line-clamp-2 mb-2">{post.caption}</p>

                      {/* Stats & Time */}
                      <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                        <span>{formatNumber(post.views)} views</span>
                        <span>{time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State for Selected Date */}
        {selectedDate && selectedPosts.length === 0 && (
          <div className="border-t border-[#E5E5E3] p-8 text-center">
            <p className="text-[#737373]">No posts for this date</p>
          </div>
        )}
      </div>

      {/* Video Preview Modal for scheduled posts */}
      {selectedPost && (
        <VideoPreviewModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}

      {/* Detail Modal with animated stats for posted posts */}
      {detailPost && (
        <PostDetailModal
          post={detailPost}
          onClose={() => setDetailPost(null)}
          performanceRank={getPerformanceRank(detailPost.id)}
        />
      )}
    </div>
  );
};
