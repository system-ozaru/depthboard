import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "viral" | "outperforming" | "success" | "warning" | "error" | "neutral";
}

export const Badge = ({ className, variant = "default", children, ...props }: BadgeProps) => {
  const variants = {
    default: "bg-[#F5F5F3] text-[#1A1A1A] border-[#E5E5E3]",
    viral: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
    outperforming: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
    success: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
    warning: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
    error: "bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]",
    neutral: "bg-[#F5F5F3] text-[#737373] border-[#E5E5E3]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
