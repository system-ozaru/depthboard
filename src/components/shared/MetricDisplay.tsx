import React from "react";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/formatters";

interface MetricDisplayProps {
  label: string;
  value: number | string;
  subLabel?: string;
  trend?: "up" | "down" | "neutral";
  layout?: "horizontal" | "vertical";
  valueClassName?: string;
  className?: string;
}

export const MetricDisplay = ({
  label,
  value,
  subLabel,
  trend,
  layout = "vertical",
  valueClassName,
  className,
}: MetricDisplayProps) => {
  const formattedValue = typeof value === "number" ? formatNumber(value) : value;

  const trendColors = {
    up: "text-[#16A34A]",
    down: "text-[#DC2626]",
    neutral: "text-[#737373]",
  };

  return (
    <div
      className={cn(
        "flex",
        layout === "vertical" ? "flex-col gap-1" : "items-center gap-2",
        className
      )}
    >
      <span className="text-sm text-[#737373]">{label}</span>
      <div className="flex items-baseline gap-1">
        <span className={cn("text-sm font-semibold text-[#1A1A1A]", valueClassName)}>
          {formattedValue}
        </span>
        {trend && (
          <span className={cn("text-xs", trendColors[trend])}>
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"}
          </span>
        )}
      </div>
      {subLabel && <span className="text-xs text-[#A3A3A3]">{subLabel}</span>}
    </div>
  );
};
