"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

// Pages that should NOT show the sidebar
const FULLSCREEN_ROUTES = ["/create"];

export const LayoutWrapper = ({ children }: LayoutWrapperProps) => {
  const pathname = usePathname();
  
  const isFullscreenRoute = FULLSCREEN_ROUTES.some(route => 
    pathname.startsWith(route)
  );

  if (isFullscreenRoute) {
    return (
      <div className="min-h-screen bg-[#FAFAF8]">
        {/* Simple header with logo */}
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#FAFAF8]">
          <div className="flex items-center gap-3 font-bold text-xl text-[#1A1A1A]">
            <div className="h-9 w-9 bg-[#1A1A1A] rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">G</span>
            </div>
            <span className="tracking-tight">Growlark</span>
          </div>
          
          {/* User avatar placeholder */}
          <div className="h-9 w-9 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white text-sm font-medium">
            U
          </div>
        </header>
        
        <main className="pt-16 min-h-screen">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full">
      <Sidebar />
      <main className="flex-1 overflow-y-auto min-w-0 bg-[#FAFAF8]">
        {children}
      </main>
    </div>
  );
};






