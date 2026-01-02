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

interface DurationChartProps {
  videos: Video[];
}

const formatYAxis = (value: number) => {
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return value.toString();
};

export const DurationChart = ({ videos }: DurationChartProps) => {
  const { durationData, optimalLength } = useMemo(() => {
    // Define duration buckets (in seconds)
    const buckets = [
      { range: "0-5", min: 0, max: 5 },
      { range: "5-10", min: 5, max: 10 },
      { range: "10-15", min: 10, max: 15 },
      { range: "15-20", min: 15, max: 20 },
      { range: "20-25", min: 20, max: 25 },
      { range: "25-30", min: 25, max: 30 },
      { range: "30-35", min: 30, max: 35 },
      { range: "35-40", min: 35, max: 40 },
      { range: "40-45", min: 40, max: 45 },
      { range: "45-50", min: 45, max: 50 },
      { range: "50-55", min: 50, max: 55 },
      { range: "55-60", min: 55, max: 60 },
      { range: "60+", min: 60, max: Infinity },
    ];

    // Group videos by duration bucket
    const bucketData = buckets.map(bucket => {
      const bucketVideos = videos.filter(
        v => v.duration >= bucket.min && v.duration < bucket.max
      );
      const totalViews = bucketVideos.reduce((sum, v) => sum + v.metrics.views, 0);
      const avgViews = bucketVideos.length > 0 ? Math.round(totalViews / bucketVideos.length) : 0;
      return { range: bucket.range, avgViews, count: bucketVideos.length };
    });

    // Find optimal length (bucket with highest average views)
    const bestBucket = bucketData.reduce(
      (best, current) => (current.avgViews > best.avgViews ? current : best),
      { range: "0-5", avgViews: 0, count: 0 }
    );

    // Parse optimal length from range
    let optimal = 0;
    if (bestBucket.range.includes("-")) {
      const [min, max] = bestBucket.range.split("-").map(Number);
      optimal = (min + max) / 2;
    } else if (bestBucket.range === "60+") {
      optimal = 60;
    }

    return { durationData: bucketData, optimalLength: optimal };
  }, [videos]);

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <h2 className="text-lg font-semibold text-[#1A1A1A] text-center mb-6">Duration Analysis</h2>
      
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={durationData} margin={{ top: 5, right: 10, left: 10, bottom: 25 }}>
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
              formatter={(value) => [formatYAxis(value as number), "Avg Views"]}
            />
            <Bar 
              dataKey="avgViews" 
              fill="#16A34A" 
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Optimal Length Indicator */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#E5E5E3]">
        <span className="text-[#737373] font-medium">Optimal Length</span>
        <span className="text-[#16A34A] font-bold text-lg">{optimalLength.toFixed(1)}s</span>
      </div>
    </div>
  );
};
