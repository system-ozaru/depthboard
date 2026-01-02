import React from "react";
import { cn } from "@/lib/utils";

interface PostingHeatmapProps {
  activity: boolean[]; // Array of 7 booleans [M, T, W, T, F, S, S]
  className?: string;
}

export const PostingHeatmap = ({ activity, className }: PostingHeatmapProps) => {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {days.map((day, index) => (
        <div key={index} className="flex flex-col items-center gap-1">
          <span className="text-[10px] text-[#A3A3A3] font-medium">{day}</span>
          <div 
            className={cn(
              "w-2 h-2 rounded-full transition-colors",
              activity[index] 
                ? "bg-[#16A34A]" 
                : "bg-[#E5E5E3]"
            )}
          />
        </div>
      ))}
    </div>
  );
};
