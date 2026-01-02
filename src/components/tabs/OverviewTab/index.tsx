"use client";

import React, { useEffect, useState } from "react";
import { FilterBar } from "./FilterBar";
import { MetricsCards, MetricType } from "./MetricsCards";
import { ViewsChart } from "./ViewsChart";
import { ViralVideosSection } from "./ViralVideosSection";
import { ViralityAnalysis } from "./ViralityAnalysis";
import { DurationChart } from "./DurationChart";
import { MetricsBreakdown } from "./MetricsBreakdown";
import { VideoStats } from "./VideoStats";
import { Video } from "@/types/video";
import { fetchVideos } from "@/services/videoDataService";
import { LoadingState } from "@/components/shared/LoadingState";
import { VideoPlayerModal } from "@/components/shared/VideoPlayerModal";

export default function OverviewTab() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [selectedMetric, setSelectedMetric] = useState<MetricType>("views");

  useEffect(() => {
    async function loadVideos() {
      setLoading(true);
      const data = await fetchVideos();
      setVideos(data);
      setLoading(false);
    }
    loadVideos();
  }, []);

  if (loading) {
    return <LoadingState message="Loading overview data..." />;
  }

  // Calculate aggregate metrics from videos
  const totalViews = videos.reduce((sum, v) => sum + v.metrics.views, 0);
  const totalLikes = videos.reduce((sum, v) => sum + v.metrics.likes, 0);
  const totalComments = videos.reduce((sum, v) => sum + v.metrics.comments, 0);
  const totalShares = videos.reduce((sum, v) => sum + v.metrics.shares, 0);
  const totalSaves = videos.reduce((sum, v) => sum + v.metrics.saves, 0);
  const totalEngagement = totalLikes + totalComments;

  const metrics = {
    views: totalViews,
    engagement: totalEngagement,
    likes: totalLikes,
    comments: totalComments,
    shares: totalShares,
    saves: totalSaves,
  };

  // Get top viral videos (sorted by views)
  const viralVideos = [...videos]
    .sort((a, b) => b.metrics.views - a.metrics.views)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <FilterBar />

      {/* Metrics Cards Row */}
      <MetricsCards 
        metrics={metrics} 
        selectedMetric={selectedMetric}
        onMetricSelect={setSelectedMetric}
      />

      {/* Chart - shows selected metric */}
      <ViewsChart videos={videos} selectedMetric={selectedMetric} />

      {/* Most Viral Videos */}
      <ViralVideosSection videos={viralVideos} onVideoClick={setSelectedVideo} />

      {/* Analysis Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ViralityAnalysis videos={videos} />
        <DurationChart videos={videos} />
      </div>

      {/* Metrics Breakdown */}
      <MetricsBreakdown videos={videos} />

      {/* Video Stats Table */}
      <VideoStats videos={videos} onVideoClick={setSelectedVideo} />
      
      {/* Video Player Modal */}
      <VideoPlayerModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}
