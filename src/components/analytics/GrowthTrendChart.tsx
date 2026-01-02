"use client";

import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const formatYAxis = (value: number) => {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
  return value.toString();
};

// Generate mock data for the last 14 days with upward trend
const generateTrendData = () => {
  const data = [];
  const now = new Date();
  
  for (let i = 13; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateKey = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}`;
    
    // Base values that grow over time (older data is lower)
    const growthFactor = 1 + ((13 - i) * 0.08); // 8% daily growth
    const randomVariation = 0.85 + Math.random() * 0.3; // 15% random variation
    
    data.push({
      date: dateKey,
      views: Math.floor(350000 * growthFactor * randomVariation),
      likes: Math.floor(25000 * growthFactor * randomVariation),
      comments: Math.floor(2500 * growthFactor * randomVariation),
      engagement: Math.floor(28000 * growthFactor * randomVariation),
    });
  }
  
  return data;
};

type MetricKey = "views" | "likes" | "comments" | "engagement";

const metricConfig: Record<MetricKey, { color: string; label: string }> = {
  views: { color: "#16A34A", label: "Views" },
  likes: { color: "#EF4444", label: "Likes" },
  comments: { color: "#3B82F6", label: "Comments" },
  engagement: { color: "#8B5CF6", label: "Engagement" },
};

export const GrowthTrendChart = () => {
  const [selectedMetrics, setSelectedMetrics] = useState<MetricKey[]>(["views", "engagement"]);
  const data = generateTrendData();

  const toggleMetric = (metric: MetricKey) => {
    setSelectedMetrics((prev) =>
      prev.includes(metric)
        ? prev.filter((m) => m !== metric)
        : [...prev, metric]
    );
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-[#1A1A1A]">Growth Trends</h3>
        <div className="flex items-center gap-2">
          {(Object.keys(metricConfig) as MetricKey[]).map((metric) => (
            <button
              key={metric}
              onClick={() => toggleMetric(metric)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                selectedMetrics.includes(metric)
                  ? "text-white"
                  : "bg-[#F5F5F3] text-[#737373] hover:bg-[#E5E5E3]"
              }`}
              style={{
                backgroundColor: selectedMetrics.includes(metric)
                  ? metricConfig[metric].color
                  : undefined,
              }}
            >
              {metricConfig[metric].label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[350px]">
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
              }}
              formatter={(value: number, name: string) => [
                formatYAxis(value),
                metricConfig[name as MetricKey]?.label || name,
              ]}
            />
            <Legend />
            {selectedMetrics.map((metric) => (
              <Line
                key={metric}
                type="monotone"
                dataKey={metric}
                name={metric}
                stroke={metricConfig[metric].color}
                strokeWidth={2}
                dot={{ fill: metricConfig[metric].color, strokeWidth: 0, r: 3 }}
                activeDot={{ r: 5, fill: metricConfig[metric].color }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};




