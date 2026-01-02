"use client";

import React, { useEffect, useRef } from "react";
import { Video } from "@/types/video";
import { X, ExternalLink, Heart, MessageCircle, Eye, Share2 } from "lucide-react";
import { formatNumber } from "@/lib/formatters";
import { PlatformIcon } from "./PlatformIcon";

interface VideoPlayerModalProps {
  video: Video | null;
  onClose: () => void;
}

export const VideoPlayerModal = ({ video, onClose }: VideoPlayerModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (video) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";
      
      // Start playing video
      if (videoRef.current) {
        videoRef.current.play().catch(() => {
          // Autoplay may be blocked by browser
        });
      }
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [video]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!video) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const openOriginalUrl = () => {
    if (video.videoUrl) {
      window.open(video.videoUrl, "_blank");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={handleBackdropClick}
    >
      <div className="relative flex gap-6 max-w-6xl w-full mx-4 max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="h-6 w-6 text-white" />
        </button>

        {/* Video Container */}
        <div className="relative flex-shrink-0 w-[350px] h-[622px] rounded-2xl overflow-hidden bg-black shadow-2xl">
          {video.videoUrl ? (
            <video
              ref={videoRef}
              src={video.videoUrl}
              className="w-full h-full object-contain bg-black"
              controls
              autoPlay
              loop
              playsInline
              poster={video.thumbnailUrl}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1A1A] to-[#333]">
              {video.thumbnailUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={video.thumbnailUrl}
                  alt={video.caption || "Video thumbnail"}
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="relative z-10 text-center p-6">
                <p className="text-white/80 mb-4">Video preview not available</p>
                <button
                  onClick={openOriginalUrl}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#1A1A1A] rounded-full font-medium hover:bg-white/90 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  View on Instagram
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Video Info Panel */}
        <div className="flex-1 bg-white rounded-2xl p-6 overflow-y-auto max-h-[622px]">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#833ab4] via-[#fd1d1d] to-[#fcb045] p-0.5">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="text-lg font-bold text-[#1A1A1A]">
                  {video.account.username.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#1A1A1A]">@{video.account.username}</span>
                <PlatformIcon platform={video.platform} className="h-4 w-4" />
              </div>
              <a
                href={video.account.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#0095F6] hover:underline"
              >
                View Profile
              </a>
            </div>
            <button
              onClick={openOriginalUrl}
              className="p-2 rounded-full hover:bg-[#F5F5F3] transition-colors"
              title="Open original"
            >
              <ExternalLink className="h-5 w-5 text-[#737373]" />
            </button>
          </div>

          {/* Caption */}
          <div className="mb-6">
            <p className="text-[#1A1A1A] leading-relaxed whitespace-pre-wrap">
              {video.caption || "No caption"}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-[#F5F5F3]">
              <div className="flex items-center gap-2 text-[#737373] mb-1">
                <Eye className="h-4 w-4" />
                <span className="text-sm">Views</span>
              </div>
              <span className="text-2xl font-bold text-[#1A1A1A]">
                {formatNumber(video.metrics.views)}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F5F3]">
              <div className="flex items-center gap-2 text-[#737373] mb-1">
                <Heart className="h-4 w-4" />
                <span className="text-sm">Likes</span>
              </div>
              <span className="text-2xl font-bold text-[#1A1A1A]">
                {formatNumber(video.metrics.likes)}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F5F3]">
              <div className="flex items-center gap-2 text-[#737373] mb-1">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">Comments</span>
              </div>
              <span className="text-2xl font-bold text-[#1A1A1A]">
                {formatNumber(video.metrics.comments)}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F5F3]">
              <div className="flex items-center gap-2 text-[#737373] mb-1">
                <Share2 className="h-4 w-4" />
                <span className="text-sm">Engagement</span>
              </div>
              <span className="text-2xl font-bold text-[#16A34A]">
                {video.metrics.engagementRate}%
              </span>
            </div>
          </div>

          {/* Audio Track */}
          {video.audioTrack && (
            <div className="p-4 rounded-xl bg-[#F5F5F3] mb-6">
              <span className="text-sm text-[#737373]">Audio</span>
              <p className="font-medium text-[#1A1A1A]">{video.audioTrack.name}</p>
              {video.audioTrack.artist && (
                <p className="text-sm text-[#737373]">{video.audioTrack.artist}</p>
              )}
            </div>
          )}

          {/* Posted Date */}
          <div className="text-sm text-[#737373]">
            Posted on {new Date(video.postedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
      </div>
    </div>
  );
};







