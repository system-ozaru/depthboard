"use client";

import React from "react";
import { SCHEDULED_POSTS } from "@/data/ownedAccountsData";
import { ScheduledPost } from "@/types/ownedAccount";
import { FaTiktok, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Clock, Video, Image, Images, CircleDot, MoreHorizontal, Play, Edit2 } from "lucide-react";
import { cn } from "@/lib/utils";

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case "tiktok":
      return <FaTiktok className="h-3.5 w-3.5" />;
    case "instagram":
      return <FaInstagram className="h-3.5 w-3.5" />;
    case "youtube":
      return <FaYoutube className="h-3.5 w-3.5" />;
    case "twitter":
      return <FaXTwitter className="h-3.5 w-3.5" />;
    default:
      return null;
  }
};

const getPlatformColor = (platform: string) => {
  switch (platform) {
    case "tiktok":
      return "bg-black text-white";
    case "instagram":
      return "bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white";
    case "youtube":
      return "bg-[#FF0000] text-white";
    case "twitter":
      return "bg-black text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "video":
      return <Video className="h-3 w-3" />;
    case "image":
      return <Image className="h-3 w-3" />;
    case "carousel":
      return <Images className="h-3 w-3" />;
    case "story":
      return <CircleDot className="h-3 w-3" />;
    default:
      return <Video className="h-3 w-3" />;
  }
};

const formatScheduledTime = (dateStr: string) => {
  if (!dateStr) return "Not scheduled";
  
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 0) return "Past due";
  if (diffHours < 1) return "Less than 1 hour";
  if (diffHours < 24) return `In ${diffHours} hour${diffHours > 1 ? "s" : ""}`;
  if (diffDays === 1) return "Tomorrow";
  if (diffDays < 7) return `In ${diffDays} days`;
  
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

const formatTime = (dateStr: string) => {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
};

const PostCard = ({ post }: { post: ScheduledPost }) => {
  const isScheduled = post.status === "scheduled";
  const isDraft = post.status === "draft";

  return (
    <div className={cn(
      "group bg-white rounded-xl border p-4 hover:shadow-lg transition-all duration-300",
      isScheduled ? "border-[#E5E5E3] hover:border-[#8B5CF6]/30" : "border-dashed border-[#E5E5E3]"
    )}>
      <div className="flex gap-4">
        {/* Thumbnail */}
        <div className="relative w-20 h-20 rounded-lg bg-gradient-to-br from-[#F5F5F3] to-[#E5E5E3] flex-shrink-0 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
          <div className={cn(
            "absolute inset-0 flex items-center justify-center",
            isDraft ? "bg-[#F5F5F3]" : "bg-gradient-to-br from-[#8B5CF6]/20 to-[#8B5CF6]/5"
          )}>
            {isDraft ? (
              <Edit2 className="h-6 w-6 text-[#A3A3A3]" />
            ) : (
              <Play className="h-6 w-6 text-[#8B5CF6] fill-[#8B5CF6]/20" />
            )}
          </div>
          
          {/* Platform badge */}
          <div className={cn(
            "absolute top-1 right-1 w-5 h-5 rounded flex items-center justify-center",
            getPlatformColor(post.platform)
          )}>
            {getPlatformIcon(post.platform)}
          </div>
          
          {/* Duration badge */}
          {post.duration && (
            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/70 rounded text-[10px] text-white">
              {Math.floor(post.duration / 60)}:{(post.duration % 60).toString().padStart(2, "0")}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#1A1A1A] line-clamp-2">{post.caption}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-xs text-[#737373]">{post.accountUsername}</span>
                <span className="text-[#E5E5E3]">•</span>
                <div className="flex items-center gap-1 text-xs text-[#737373]">
                  {getTypeIcon(post.type)}
                  <span className="capitalize">{post.type}</span>
                </div>
              </div>
            </div>
            
            <button className="p-1.5 rounded-lg hover:bg-[#F5F5F3] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <MoreHorizontal className="h-4 w-4 text-[#737373]" />
            </button>
          </div>

          {/* Schedule info */}
          <div className="flex items-center gap-2 mt-3">
            {isScheduled ? (
              <>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#8B5CF6]/10 rounded-full">
                  <Clock className="h-3 w-3 text-[#8B5CF6]" />
                  <span className="text-xs font-medium text-[#8B5CF6]">{formatScheduledTime(post.scheduledFor)}</span>
                </div>
                <span className="text-xs text-[#A3A3A3]">{formatTime(post.scheduledFor)}</span>
              </>
            ) : (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F5F5F3] rounded-full">
                <span className="text-xs font-medium text-[#737373]">Draft</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const UpcomingPostsSection = () => {
  const scheduledPosts = SCHEDULED_POSTS.filter(p => p.status === "scheduled");
  const draftPosts = SCHEDULED_POSTS.filter(p => p.status === "draft");

  return (
    <div className="space-y-6">
      {/* Scheduled Posts */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Upcoming Posts</h2>
            <span className="px-2 py-0.5 bg-[#8B5CF6]/10 text-[#8B5CF6] text-xs font-medium rounded-full">
              {scheduledPosts.length} scheduled
            </span>
          </div>
          <button className="text-sm text-[#8B5CF6] font-medium hover:underline">
            View All
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {scheduledPosts.slice(0, 6).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* Draft Posts */}
      {draftPosts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-[#1A1A1A]">Drafts</h2>
            <span className="px-2 py-0.5 bg-[#F5F5F3] text-[#737373] text-xs font-medium rounded-full">
              {draftPosts.length} drafts
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {draftPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};







