import React from "react";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  type?: "spinner" | "skeleton";
  rows?: number;
  className?: string;
  message?: string;
}

export const LoadingState = ({ type = "spinner", rows = 5, className, message }: LoadingStateProps) => {
  if (type === "skeleton") {
    return (
      <div className={cn("space-y-3 animate-pulse", className)}>
        <div className="h-10 w-full bg-[#E5E5E3] rounded-lg" />
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-16 w-full bg-[#F5F5F3] rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center justify-center py-12 gap-3", className)}>
      <div className="relative">
        <div className="h-12 w-12 rounded-full border-4 border-[#E5E5E3] border-t-[#1A1A1A] animate-spin" />
      </div>
      {message && <p className="text-sm text-[#737373]">{message}</p>}
    </div>
  );
};

export const ChartSkeleton = () => (
  <div className="h-[300px] w-full bg-[#F5F5F3] rounded-xl animate-pulse" />
);

export const CardSkeleton = () => (
  <div className="p-6 rounded-2xl border border-[#E5E5E3] bg-white animate-pulse">
    <div className="h-4 w-24 bg-[#E5E5E3] rounded mb-2" />
    <div className="h-8 w-32 bg-[#E5E5E3] rounded" />
  </div>
);
