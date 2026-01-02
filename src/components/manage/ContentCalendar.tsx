"use client";

import React, { useState } from "react";
import { SCHEDULED_POSTS } from "@/data/ownedAccountsData";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaTiktok, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { cn } from "@/lib/utils";

interface ContentCalendarProps {
  fullView?: boolean;
}

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case "tiktok":
      return <FaTiktok className="h-2.5 w-2.5" />;
    case "instagram":
      return <FaInstagram className="h-2.5 w-2.5" />;
    case "youtube":
      return <FaYoutube className="h-2.5 w-2.5" />;
    case "twitter":
      return <FaXTwitter className="h-2.5 w-2.5" />;
    default:
      return null;
  }
};

const getPlatformColor = (platform: string) => {
  switch (platform) {
    case "tiktok":
      return "bg-black";
    case "instagram":
      return "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]";
    case "youtube":
      return "bg-[#FF0000]";
    case "twitter":
      return "bg-black";
    default:
      return "bg-gray-500";
  }
};

export const ContentCalendar = ({ fullView = false }: ContentCalendarProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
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
    return SCHEDULED_POSTS.filter(post => {
      if (!post.scheduledFor || post.status !== "scheduled") return false;
      const postDate = new Date(post.scheduledFor);
      return (
        postDate.getDate() === targetDate.getDate() &&
        postDate.getMonth() === targetDate.getMonth() &&
        postDate.getFullYear() === targetDate.getFullYear()
      );
    });
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const monthYear = currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  // Calculate calendar grid
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < startingDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <div className={cn(
      "bg-white rounded-2xl border border-[#E5E5E3]",
      fullView ? "p-6" : "p-4"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className={cn(
          "font-semibold text-[#1A1A1A]",
          fullView ? "text-lg" : "text-base"
        )}>
          {fullView ? "Content Calendar" : monthYear}
        </h3>
        <div className="flex items-center gap-1">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-1.5 rounded-lg hover:bg-[#F5F5F3] transition-colors"
          >
            <ChevronLeft className="h-4 w-4 text-[#737373]" />
          </button>
          {fullView && (
            <span className="px-3 text-sm font-medium text-[#1A1A1A]">{monthYear}</span>
          )}
          <button
            onClick={() => navigateMonth(1)}
            className="p-1.5 rounded-lg hover:bg-[#F5F5F3] transition-colors"
          >
            <ChevronRight className="h-4 w-4 text-[#737373]" />
          </button>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-center text-xs text-[#A3A3A3] py-1">
            {fullView ? day : day.charAt(0)}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const posts = getPostsForDay(day);
          const hasPost = posts.length > 0;
          const today = isToday(day);

          return (
            <div
              key={day}
              className={cn(
                "aspect-square rounded-lg flex flex-col items-center justify-center relative cursor-pointer transition-all",
                today ? "bg-[#8B5CF6] text-white" : "hover:bg-[#F5F5F3]",
                fullView ? "p-2" : "p-1"
              )}
            >
              <span className={cn(
                "text-sm",
                today ? "font-semibold" : "text-[#1A1A1A]"
              )}>
                {day}
              </span>
              
              {/* Post indicators */}
              {hasPost && (
                <div className={cn(
                  "flex items-center justify-center gap-0.5",
                  fullView ? "mt-1" : "absolute -bottom-0.5"
                )}>
                  {posts.slice(0, 3).map((post, i) => (
                    <div
                      key={i}
                      className={cn(
                        "rounded-full text-white flex items-center justify-center",
                        getPlatformColor(post.platform),
                        fullView ? "w-4 h-4" : "w-1.5 h-1.5"
                      )}
                    >
                      {fullView && getPlatformIcon(post.platform)}
                    </div>
                  ))}
                  {posts.length > 3 && fullView && (
                    <span className="text-xs text-[#737373]">+{posts.length - 3}</span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend - only in full view */}
      {fullView && (
        <div className="mt-6 pt-4 border-t border-[#E5E5E3]">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-xs text-[#737373]">Platforms:</span>
            {[
              { platform: "tiktok", name: "TikTok" },
              { platform: "instagram", name: "Instagram" },
              { platform: "youtube", name: "YouTube" },
              { platform: "twitter", name: "Twitter/X" },
            ].map((item) => (
              <div key={item.platform} className="flex items-center gap-1.5">
                <div className={cn(
                  "w-4 h-4 rounded-full flex items-center justify-center text-white",
                  getPlatformColor(item.platform)
                )}>
                  {getPlatformIcon(item.platform)}
                </div>
                <span className="text-xs text-[#737373]">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};







