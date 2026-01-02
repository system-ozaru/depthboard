import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      primary: "bg-[#1A1A1A] text-white hover:bg-[#333333]",
      secondary: "bg-[#F5F5F3] text-[#1A1A1A] hover:bg-[#EBEBEB]",
      outline: "border border-[#E5E5E3] bg-white text-[#1A1A1A] hover:bg-[#F5F5F3] hover:border-[#D5D5D3]",
      ghost: "text-[#737373] hover:bg-[#F5F5F3] hover:text-[#1A1A1A]",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm gap-1.5",
      md: "h-10 px-5 text-sm gap-2",
      lg: "h-12 px-6 text-base gap-2",
      icon: "h-10 w-10",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
