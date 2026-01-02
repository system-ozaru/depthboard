"use client";

import React, { useState, useEffect } from "react";
import { VideoTableView } from "@/components/tabs/VideosTab/VideoTableView";
import { VideoTableFilters } from "@/components/tabs/VideosTab/VideoTableFilters";
import { Video } from "@/types/video";
import { fetchVideos } from "@/services/videoDataService";
import { LoadingState } from "@/components/shared/LoadingState";
import { VideoPlayerModal } from "@/components/shared/VideoPlayerModal";

const DEFAULT_COLUMNS = [
  "account",
  "platform", 
  "thumbnail",
  "videoTitle",
  "views",
  "likes",
  "comments",
  "engagementRate",
  "viewsPerformance",
  "uploaded",
];

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleColumns, setVisibleColumns] = useState<string[]>(DEFAULT_COLUMNS);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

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
    return (
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-[#1A1A1A]">All Videos</h1>
        </div>
        <LoadingState message="Loading videos..." />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-[#1A1A1A]">All Videos</h1>
      </div>
      
      <VideoTableFilters 
        videoCount={videos.length}
        selectedColumns={visibleColumns}
        onColumnsChange={setVisibleColumns}
      />
      <VideoTableView 
        videos={videos} 
        visibleColumns={visibleColumns}
        onVideoClick={setSelectedVideo}
      />
      
      {/* Video Player Modal */}
      <VideoPlayerModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}

