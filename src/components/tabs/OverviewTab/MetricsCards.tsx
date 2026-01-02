"use client";

import React from "react";
import { formatNumber } from "@/lib/formatters";

export type MetricType = "views" | "engagement" | "likes" | "comments" | "shares" | "saves";

interface MetricCardProps {
  label: string;
  value: number;
  subtitle: string;
  isActive?: boolean;
  onClick?: () => void;
}

interface MetricsCardsProps {
  metrics: {
    views: number;
    engagement: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
  };
  selectedMetric: MetricType;
  onMetricSelect: (metric: MetricType) => void;
}

const MetricCard = ({ label, value, subtitle, isActive, onClick }: MetricCardProps) => {
  return (
    <button 
      onClick={onClick}
      className={`p-5 rounded-2xl border transition-all cursor-pointer text-left w-full ${
        isActive 
          ? "border-[#1A1A1A] bg-[#E8F0E8] ring-2 ring-[#16A34A]/20" 
          : "border-[#E5E5E3] bg-white hover:border-[#D5D5D3] hover:bg-[#FAFAF8]"
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm text-[#737373] font-medium">{label}</span>
        {isActive && <div className="h-2 w-2 rounded-full bg-[#16A34A]" />}
      </div>
      <div className="text-2xl font-bold text-[#1A1A1A]">
        {formatNumber(value)}
      </div>
      <div className="text-xs text-[#A3A3A3] mt-1">{subtitle}</div>
    </button>
  );
};

export const MetricsCards = ({ metrics, selectedMetric, onMetricSelect }: MetricsCardsProps) => {
  const metricCards: { key: MetricType; label: string; value: number; subtitle: string }[] = [
    { key: "views", label: "Views", value: metrics.views, subtitle: "Total" },
    { key: "engagement", label: "Engagement", value: metrics.engagement, subtitle: "Likes + Comments" },
    { key: "likes", label: "Likes", value: metrics.likes, subtitle: "Total" },
    { key: "comments", label: "Comments", value: metrics.comments, subtitle: "Total" },
    { key: "shares", label: "Shares", value: metrics.shares, subtitle: "Total" },
    { key: "saves", label: "Saves", value: metrics.saves, subtitle: "Total" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {metricCards.map((metric) => (
        <MetricCard
          key={metric.key}
          label={metric.label}
          value={metric.value}
          subtitle={metric.subtitle}
          isActive={selectedMetric === metric.key}
          onClick={() => onMetricSelect(metric.key)}
        />
      ))}
    </div>
  );
};
