"use client";

import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Video } from "@/types/video";

interface ViralityAnalysisProps {
  videos: Video[];
}

const formatYAxis = (value: number) => {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toString();
};

export const ViralityAnalysis = ({ videos }: ViralityAnalysisProps) => {
  const viralityData = useMemo(() => {
    // Calculate median views
    const views = videos.map(v => v.metrics.views).sort((a, b) => a - b);
    const medianViews = views.length > 0 
      ? views[Math.floor(views.length / 2)] 
      : 1000;

    // Categorize videos by performance relative to median
    const ranges = [
      { range: "Below 1x", min: 0, max: 1, count: 0 },
      { range: "1x-5x", min: 1, max: 5, count: 0 },
      { range: "5x-10x", min: 5, max: 10, count: 0 },
      { range: "10x-25x", min: 10, max: 25, count: 0 },
      { range: "25x-50x", min: 25, max: 50, count: 0 },
      { range: "50x-100x", min: 50, max: 100, count: 0 },
      { range: "100x+", min: 100, max: Infinity, count: 0 },
    ];

    for (const video of videos) {
      const multiplier = medianViews > 0 ? video.metrics.views / medianViews : 0;
      for (const range of ranges) {
        if (multiplier >= range.min && multiplier < range.max) {
          range.count++;
          break;
        }
      }
    }

    return ranges.map(r => ({ range: r.range, count: r.count }));
  }, [videos]);

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <h2 className="text-lg font-semibold text-[#1A1A1A] text-center mb-6">Virality Median Analysis</h2>
      
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={viralityData} margin={{ top: 5, right: 10, left: 10, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E3" vertical={false} />
            <XAxis 
              dataKey="range" 
              stroke="#A3A3A3" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
              angle={-45}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              stroke="#A3A3A3" 
              fontSize={12}
              tickFormatter={formatYAxis}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E5E3",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                color: "#1A1A1A",
              }}
              formatter={(value) => [(value as number).toLocaleString(), "Videos"]}
            />
            <Bar 
              dataKey="count" 
              fill="#16A34A" 
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
