"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { formatNumber } from "@/lib/formatters";

interface EngagementPieChartProps {
  likes: number;
  comments: number;
  shares: number;
  saves: number;
}

const COLORS = {
  likes: "#EF4444",
  comments: "#3B82F6",
  shares: "#F59E0B",
  saves: "#EC4899",
};

export const EngagementPieChart = ({ likes, comments, shares, saves }: EngagementPieChartProps) => {
  const data = [
    { name: "Likes", value: likes, color: COLORS.likes },
    { name: "Comments", value: comments, color: COLORS.comments },
    { name: "Shares", value: shares, color: COLORS.shares },
    { name: "Saves", value: saves, color: COLORS.saves },
  ];

  const total = likes + comments + shares + saves;

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; value: number; color: string } }> }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      const percentage = ((item.value / total) * 100).toFixed(1);
      return (
        <div className="bg-white border border-[#E5E5E3] rounded-xl p-3 shadow-lg">
          <p className="text-sm font-medium text-[#1A1A1A]">{item.name}</p>
          <p className="text-sm text-[#737373]">
            {formatNumber(item.value)} ({percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <h3 className="text-lg font-semibold text-[#1A1A1A] mb-6">Engagement Breakdown</h3>
      
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) => (
                <span className="text-sm text-[#737373]">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Stats below chart */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-[#737373]">{item.name}:</span>
            <span className="text-sm font-medium text-[#1A1A1A]">
              {formatNumber(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};





