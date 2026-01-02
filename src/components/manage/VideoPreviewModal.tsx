"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ScheduledPostFromDB } from "@/services/manageDataService";
import { X, Clock, Sparkles, TrendingUp, Eye, Heart, MessageCircle, Timer, SkipForward, Loader2, Check } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { formatNumber } from "@/lib/formatters";
import { getProxiedImageUrl } from "@/lib/imageProxy";
import { cn } from "@/lib/utils";

interface VideoPreviewModalProps {
  post: ScheduledPostFromDB;
  onClose: () => void;
}

interface EngagementPrediction {
  views: number;
  likes: number;
  comments: number;
  skipRate: number;
  avgWatchTime: number; // in seconds
}

interface RetentionPoint {
  time: number; // percentage of video (0-100)
  retention: number; // percentage of viewers still watching (0-100)
}

// Generate initial engagement prediction based on post data
const generateInitialPrediction = (post: ScheduledPostFromDB): EngagementPrediction => {
  // Use some randomization for demo purposes
  const baseViews = Math.floor(Math.random() * 500000) + 50000;
  const engagementMultiplier = 0.02 + Math.random() * 0.08; // 2-10% engagement
  
  return {
    views: baseViews,
    likes: Math.floor(baseViews * engagementMultiplier),
    comments: Math.floor(baseViews * engagementMultiplier * 0.05),
    skipRate: Math.floor(30 + Math.random() * 25), // 30-55%
    avgWatchTime: Math.floor(15 + Math.random() * 30), // 15-45 seconds
  };
};

// Generate initial retention curve
const generateInitialRetention = (): RetentionPoint[] => {
  const points: RetentionPoint[] = [];
  let retention = 100;
  
  for (let i = 0; i <= 100; i += 5) {
    points.push({ time: i, retention });
    // Steeper drop at beginning, then gradual decline
    if (i < 20) {
      retention -= Math.random() * 8 + 4; // 4-12% drop per 5%
    } else if (i < 50) {
      retention -= Math.random() * 4 + 2; // 2-6% drop
    } else {
      retention -= Math.random() * 3 + 1; // 1-4% drop
    }
    retention = Math.max(retention, 5); // Minimum 5% retention
  }
  
  return points;
};

// Generate improved retention (after AI enhancement)
const generateImprovedRetention = (original: RetentionPoint[]): RetentionPoint[] => {
  return original.map((point, index) => ({
    time: point.time,
    retention: Math.min(100, point.retention * (1 + 0.15 + Math.random() * 0.2)), // 15-35% improvement
  }));
};

// Retention Graph Component
const RetentionGraph = ({ data, improved }: { data: RetentionPoint[]; improved: boolean }) => {
  const width = 300;
  const height = 120;
  const padding = { top: 10, right: 10, bottom: 25, left: 35 };
  const graphWidth = width - padding.left - padding.right;
  const graphHeight = height - padding.top - padding.bottom;

  // Create path from data points
  const createPath = (points: RetentionPoint[]) => {
    return points.map((point, index) => {
      const x = padding.left + (point.time / 100) * graphWidth;
      const y = padding.top + graphHeight - (point.retention / 100) * graphHeight;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  const pathD = createPath(data);

  return (
    <div className="bg-[#F5F5F3] rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Timer className="h-4 w-4 text-[#737373]" />
        <span className="text-sm font-medium text-[#1A1A1A]">Predicted Retention</span>
        {improved && (
          <span className="ml-auto text-xs text-green-600 font-medium flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            Improved
          </span>
        )}
      </div>
      
      <svg width={width} height={height} className="w-full">
        {/* Grid lines */}
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={padding.top + graphHeight} stroke="#E5E5E3" strokeWidth="1" />
        <line x1={padding.left} y1={padding.top + graphHeight} x2={padding.left + graphWidth} y2={padding.top + graphHeight} stroke="#E5E5E3" strokeWidth="1" />
        
        {/* 50% line */}
        <line 
          x1={padding.left} 
          y1={padding.top + graphHeight / 2} 
          x2={padding.left + graphWidth} 
          y2={padding.top + graphHeight / 2} 
          stroke="#E5E5E3" 
          strokeWidth="1" 
          strokeDasharray="4"
        />
        
        {/* Y-axis labels */}
        <text x={padding.left - 5} y={padding.top + 4} textAnchor="end" className="text-[10px] fill-[#737373]">100%</text>
        <text x={padding.left - 5} y={padding.top + graphHeight / 2 + 4} textAnchor="end" className="text-[10px] fill-[#737373]">50%</text>
        <text x={padding.left - 5} y={padding.top + graphHeight + 4} textAnchor="end" className="text-[10px] fill-[#737373]">0</text>
        
        {/* X-axis labels */}
        <text x={padding.left} y={height - 5} textAnchor="start" className="text-[10px] fill-[#737373]">0:00</text>
        <text x={padding.left + graphWidth} y={height - 5} textAnchor="end" className="text-[10px] fill-[#737373]">End</text>
        
        {/* Gradient fill */}
        <defs>
          <linearGradient id={`retention-gradient-${improved ? 'improved' : 'initial'}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={improved ? "#10B981" : "#6B7280"} stopOpacity="0.3" />
            <stop offset="100%" stopColor={improved ? "#10B981" : "#6B7280"} stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        {/* Fill area */}
        <path 
          d={`${pathD} L ${padding.left + graphWidth} ${padding.top + graphHeight} L ${padding.left} ${padding.top + graphHeight} Z`}
          fill={`url(#retention-gradient-${improved ? 'improved' : 'initial'})`}
        />
        
        {/* Line */}
        <path 
          d={pathD}
          fill="none"
          stroke={improved ? "#10B981" : "#6B7280"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

// Store for persisting AI improvements across modal opens
const aiImprovementStore = new Map<string, { 
  improvedCaption: string; 
  improvedPrediction: EngagementPrediction;
  improvedRetention: RetentionPoint[];
}>();

export const VideoPreviewModal = ({ post, onClose }: VideoPreviewModalProps) => {
  const scheduledDate = new Date(post.scheduledFor);
  const formattedDate = scheduledDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const formattedTime = scheduledDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const isVideo = post.type === "Video" && post.videoUrl;
  
  // State
  const [prediction, setPrediction] = useState<EngagementPrediction>(() => generateInitialPrediction(post));
  const [retention, setRetention] = useState<RetentionPoint[]>(() => generateInitialRetention());
  const [isImproving, setIsImproving] = useState(false);
  const [isImproved, setIsImproved] = useState(false);
  const [improvedCaption, setImprovedCaption] = useState<string | null>(null);
  const [improvementPercent, setImprovementPercent] = useState(0);

  // Load persisted improvements on mount
  useEffect(() => {
    const stored = aiImprovementStore.get(post.id);
    if (stored) {
      setImprovedCaption(stored.improvedCaption);
      setPrediction(stored.improvedPrediction);
      setRetention(stored.improvedRetention);
      setIsImproved(true);
      
      // Calculate improvement percent from stored data
      const initialPred = generateInitialPrediction(post);
      const percent = Math.round(((stored.improvedPrediction.views - initialPred.views) / initialPred.views) * 100);
      setImprovementPercent(percent);
    }
  }, [post.id]);

  const handleAIImprove = useCallback(async () => {
    if (isImproved || isImproving) return;
    
    setIsImproving(true);
    
    try {
      const response = await fetch('/api/ai-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ caption: post.caption }),
      });
      
      if (!response.ok) throw new Error('Failed to improve caption');
      
      const data = await response.json();
      const newCaption = data.improvedCaption;
      
      // Calculate improvement (15-35%)
      const improvement = 0.15 + Math.random() * 0.20;
      const percent = Math.round(improvement * 100);
      setImprovementPercent(percent);
      
      // Update prediction with improvement
      const newPrediction: EngagementPrediction = {
        views: Math.floor(prediction.views * (1 + improvement)),
        likes: Math.floor(prediction.likes * (1 + improvement * 1.2)),
        comments: Math.floor(prediction.comments * (1 + improvement * 1.3)),
        skipRate: Math.max(10, prediction.skipRate - Math.floor(improvement * 20)),
        avgWatchTime: Math.floor(prediction.avgWatchTime * (1 + improvement * 0.5)),
      };
      
      // Generate improved retention
      const newRetention = generateImprovedRetention(retention);
      
      // Update state
      setImprovedCaption(newCaption);
      setPrediction(newPrediction);
      setRetention(newRetention);
      setIsImproved(true);
      
      // Persist to store
      aiImprovementStore.set(post.id, {
        improvedCaption: newCaption,
        improvedPrediction: newPrediction,
        improvedRetention: newRetention,
      });
      
    } catch (error) {
      console.error('AI improvement failed:', error);
      // Fallback: still show improvement with mock caption
      const improvement = 0.15 + Math.random() * 0.20;
      const percent = Math.round(improvement * 100);
      setImprovementPercent(percent);
      
      const mockImprovedCaption = `${post.caption}\n\n✨ Enhanced for better engagement! #viral #trending #fyp`;
      
      const newPrediction: EngagementPrediction = {
        views: Math.floor(prediction.views * (1 + improvement)),
        likes: Math.floor(prediction.likes * (1 + improvement * 1.2)),
        comments: Math.floor(prediction.comments * (1 + improvement * 1.3)),
        skipRate: Math.max(10, prediction.skipRate - Math.floor(improvement * 20)),
        avgWatchTime: Math.floor(prediction.avgWatchTime * (1 + improvement * 0.5)),
      };
      
      const newRetention = generateImprovedRetention(retention);
      
      setImprovedCaption(mockImprovedCaption);
      setPrediction(newPrediction);
      setRetention(newRetention);
      setIsImproved(true);
      
      aiImprovementStore.set(post.id, {
        improvedCaption: mockImprovedCaption,
        improvedPrediction: newPrediction,
        improvedRetention: newRetention,
      });
    } finally {
      setIsImproving(false);
    }
  }, [isImproved, isImproving, post.caption, post.id, prediction, retention]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-white transition-colors shadow-lg"
        >
          <X className="h-5 w-5 text-[#1A1A1A]" />
        </button>

        {/* Video/Image Preview - 9:16 aspect ratio */}
        <div className="w-[320px] bg-black flex-shrink-0 flex items-center justify-center">
          <div className="relative w-full aspect-[9/16] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
            {isVideo ? (
              <video
                src={post.videoUrl!}
                className="w-full h-full object-cover"
                autoPlay
                loop
                playsInline
                controls
                poster={getProxiedImageUrl(post.thumbnailUrl) || undefined}
              />
            ) : post.thumbnailUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={getProxiedImageUrl(post.thumbnailUrl) || post.thumbnailUrl} 
                alt="" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <div className="flex items-center justify-center text-white/30">
                <FaInstagram className="h-12 w-12" />
              </div>
            )}

            {/* Scheduled Badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-full pointer-events-none">
              <Clock className="h-3.5 w-3.5 text-white" />
              <span className="text-xs text-white font-medium">{formattedDate} at {formattedTime}</span>
            </div>
          </div>
        </div>

        {/* Content Panel */}
        <div className="flex-1 p-6 overflow-y-auto">
          {/* Account Info */}
          <div className="flex items-center gap-3 mb-4">
            {post.accountAvatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img 
                src={post.accountAvatarUrl} 
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] flex items-center justify-center">
                <FaInstagram className="h-5 w-5 text-white" />
              </div>
            )}
            <div className="flex-1">
              <p className="font-medium text-[#1A1A1A]">{post.accountUsername}</p>
              <p className="text-sm text-[#737373]">Scheduled post</p>
            </div>
            <div className="w-6 h-6 rounded flex items-center justify-center bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]">
              <FaInstagram className="h-3.5 w-3.5 text-white" />
            </div>
          </div>

          {/* Caption Section */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[#1A1A1A]">
                {isImproved ? "Original Caption" : "Caption"}
              </span>
              {!isImproved && (
                <button
                  onClick={handleAIImprove}
                  disabled={isImproving}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                    isImproving 
                      ? "bg-[#F5F5F3] text-[#737373] cursor-wait"
                      : "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-sm"
                  )}
                >
                  {isImproving ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Improving...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      AI Improve
                    </>
                  )}
                </button>
              )}
            </div>
            <p className={cn(
              "text-sm text-[#737373] whitespace-pre-wrap p-3 rounded-lg",
              isImproved ? "bg-[#F5F5F3]" : ""
            )}>
              {post.caption}
            </p>
          </div>

          {/* Improved Caption */}
          {isImproved && improvedCaption && (
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-green-600">AI-Improved Caption</span>
                <Check className="h-4 w-4 text-green-600" />
              </div>
              <p className="text-sm text-[#1A1A1A] whitespace-pre-wrap p-3 rounded-lg bg-green-50 border border-green-200">
                {improvedCaption}
              </p>
            </div>
          )}

          {/* Engagement Prediction */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#737373]" />
                <span className="text-sm font-medium text-[#1A1A1A]">Engagement Prediction</span>
              </div>
              {isImproved && (
                <span className="flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                  <TrendingUp className="h-3 w-3" />
                  +{improvementPercent}% improvement
                </span>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#F5F5F3] rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-[#737373] mb-1">
                  <Eye className="h-3.5 w-3.5" />
                  <span className="text-xs">Predicted Views</span>
                </div>
                <p className={cn(
                  "text-lg font-semibold",
                  isImproved ? "text-green-600" : "text-[#1A1A1A]"
                )}>
                  {formatNumber(prediction.views)}
                </p>
              </div>
              
              <div className="bg-[#F5F5F3] rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-[#737373] mb-1">
                  <Heart className="h-3.5 w-3.5" />
                  <span className="text-xs">Predicted Likes</span>
                </div>
                <p className={cn(
                  "text-lg font-semibold",
                  isImproved ? "text-green-600" : "text-[#1A1A1A]"
                )}>
                  {formatNumber(prediction.likes)}
                </p>
              </div>
              
              <div className="bg-[#F5F5F3] rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-[#737373] mb-1">
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span className="text-xs">Predicted Comments</span>
                </div>
                <p className={cn(
                  "text-lg font-semibold",
                  isImproved ? "text-green-600" : "text-[#1A1A1A]"
                )}>
                  {formatNumber(prediction.comments)}
                </p>
              </div>
              
              <div className="bg-[#F5F5F3] rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-[#737373] mb-1">
                  <SkipForward className="h-3.5 w-3.5" />
                  <span className="text-xs">Predicted Skip Rate</span>
                </div>
                <p className={cn(
                  "text-lg font-semibold",
                  isImproved ? "text-green-600" : "text-[#1A1A1A]"
                )}>
                  {prediction.skipRate}%
                </p>
              </div>
              
              <div className="bg-[#F5F5F3] rounded-lg p-3 col-span-2">
                <div className="flex items-center gap-1.5 text-[#737373] mb-1">
                  <Timer className="h-3.5 w-3.5" />
                  <span className="text-xs">Avg. Watch Time</span>
                </div>
                <p className={cn(
                  "text-lg font-semibold",
                  isImproved ? "text-green-600" : "text-[#1A1A1A]"
                )}>
                  {prediction.avgWatchTime} sec
                </p>
              </div>
            </div>
          </div>

          {/* Retention Graph */}
          <RetentionGraph data={retention} improved={isImproved} />
        </div>
      </div>
    </div>
  );
};






