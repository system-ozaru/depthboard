"use client";

import React, { useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Video } from "@/types/video";
import { MetricType } from "./MetricsCards";

interface ViewsChartProps {
  videos: Video[];
  selectedMetric?: MetricType;
}

const formatYAxis = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return value.toString();
};

const metricLabels: Record<MetricType, string> = {
  views: "Views",
  engagement: "Engagement",
  likes: "Likes",
  comments: "Comments",
  shares: "Shares",
  saves: "Saves",
};

const metricColors: Record<MetricType, string> = {
  views: "#16A34A",
  engagement: "#8B5CF6",
  likes: "#EF4444",
  comments: "#3B82F6",
  shares: "#F59E0B",
  saves: "#EC4899",
};

export const ViewsChart = ({ videos, selectedMetric = "views" }: ViewsChartProps) => {
  const [mode, setMode] = useState<"daily" | "cumulative">("daily");

  const chartData = useMemo(() => {
    // Group videos by date
    const metricByDate = new Map<string, number>();
    
    for (const video of videos) {
      if (!video.postedAt) continue;
      const date = new Date(video.postedAt);
      const dateKey = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}`;
      const existing = metricByDate.get(dateKey) || 0;
      
      // Get value based on selected metric
      let metricValue = 0;
      switch (selectedMetric) {
        case "views":
          metricValue = video.metrics.views;
          break;
        case "engagement":
          metricValue = video.metrics.likes + video.metrics.comments;
          break;
        case "likes":
          metricValue = video.metrics.likes;
          break;
        case "comments":
          metricValue = video.metrics.comments;
          break;
        case "shares":
          metricValue = video.metrics.shares;
          break;
        case "saves":
          metricValue = video.metrics.saves;
          break;
      }
      
      metricByDate.set(dateKey, existing + metricValue);
    }

    // Sort by date and create array
    const sortedDates = Array.from(metricByDate.entries())
      .sort(([a], [b]) => {
        const [dayA, monthA] = a.split('/').map(Number);
        const [dayB, monthB] = b.split('/').map(Number);
        if (monthA !== monthB) return monthA - monthB;
        return dayA - dayB;
      });

    const dailyData = sortedDates.map(([date, value]) => ({ date, value }));

    // Calculate cumulative
    let cumulative = 0;
    const cumulativeData = dailyData.map(({ date, value }) => {
      cumulative += value;
      return { date, value: cumulative };
    });

    return { dailyData, cumulativeData };
  }, [videos, selectedMetric]);

  const data = mode === "daily" ? chartData.dailyData : chartData.cumulativeData;
  const avgValue = data.length > 0 
    ? data.reduce((sum, d) => sum + d.value, 0) / data.length 
    : 0;
  
  const chartColor = metricColors[selectedMetric];
  const chartLabel = metricLabels[selectedMetric];

  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6 text-center text-[#737373]">
        No data available for chart
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="inline-flex rounded-full bg-[#F5F5F3] p-1">
            <button
              onClick={() => setMode("daily")}
              className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                mode === "daily"
                  ? "bg-white text-[#1A1A1A] shadow-sm"
                  : "text-[#737373] hover:text-[#1A1A1A]"
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setMode("cumulative")}
              className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                mode === "cumulative"
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#737373] hover:text-[#1A1A1A]"
              }`}
            >
              Cumulative
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: chartColor }}
            />
            <span className="text-sm font-medium text-[#1A1A1A]">{chartLabel}</span>
          </div>
        </div>

        <div className="text-sm text-[#A3A3A3] font-medium">
          Growlark
        </div>
      </div>

      {/* Chart */}
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E3" />
            <XAxis 
              dataKey="date" 
              stroke="#A3A3A3" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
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
              formatter={(value) => [formatYAxis(value as number), chartLabel]}
            />
            <ReferenceLine
              y={avgValue}
              stroke={chartColor}
              strokeDasharray="5 5"
              strokeWidth={2}
              strokeOpacity={0.5}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={chartColor}
              strokeWidth={3}
              dot={{ fill: chartColor, strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: chartColor }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
