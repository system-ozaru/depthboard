"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { formatNumber } from "@/lib/formatters";

interface AccountData {
  username: string;
  views: number;
  engagement: number;
  growth: number;
}

interface TopPerformersChartProps {
  accounts: AccountData[];
}

const COLORS = ["#16A34A", "#22C55E", "#4ADE80", "#86EFAC", "#BBF7D0"];

export const TopPerformersChart = ({ accounts }: TopPerformersChartProps) => {
  // Sort by views and take top 5
  const topAccounts = [...accounts]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5)
    .map((acc, index) => ({
      ...acc,
      fill: COLORS[index],
    }));

  const formatYAxis = (value: number) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return value.toString();
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-[#1A1A1A]">Top Performing Accounts</h3>
        <span className="text-sm text-[#737373]">By total views</span>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={topAccounts}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E3" horizontal={true} vertical={false} />
            <XAxis
              type="number"
              stroke="#A3A3A3"
              fontSize={12}
              tickFormatter={formatYAxis}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              type="category"
              dataKey="username"
              stroke="#A3A3A3"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#1A1A1A" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E5E3",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              formatter={(value) => [formatNumber(value as number), "Views"]}
              labelFormatter={(label) => `@${label}`}
            />
            <Bar dataKey="views" radius={[0, 8, 8, 0]} barSize={24}>
              {topAccounts.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Growth indicators */}
      <div className="mt-4 space-y-2">
        {topAccounts.map((account, index) => (
          <div key={account.username} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: account.fill }}
              />
              <span className="text-[#737373]">@{account.username}</span>
            </div>
            <span className="text-[#16A34A] font-medium">+{account.growth.toFixed(1)}% growth</span>
          </div>
        ))}
      </div>
    </div>
  );
};




