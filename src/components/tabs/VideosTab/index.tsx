"use client";

import React, { useState, useEffect } from "react";
import { VideoTableView } from "./VideoTableView";
import { VideoTableFilters } from "./VideoTableFilters";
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

export default function VideosTab() {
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
    return <LoadingState message="Loading videos..." />;
  }

  return (
    <div className="space-y-4">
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
