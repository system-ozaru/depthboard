"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Video, 
  Users, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  FolderOpen,
  Compass,
  Plus,
  Layers,
  BarChart3,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  className?: string;
}

export const Sidebar = ({ className }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/" },
    { icon: BarChart3, label: "Analytics", href: "/analytics" },
    { icon: Layers, label: "Manage", href: "/manage" },
    { icon: Video, label: "All Videos", href: "/videos" },
    { icon: Users, label: "All Accounts", href: "/accounts" },
    { icon: Compass, label: "Explore Accounts", href: "/explore" },
    { icon: FolderOpen, label: "Collections", href: "/collections" },
  ];

  const isActive = (href: string) => {
    if (href === "/" && (pathname === "/" || pathname.startsWith("/c/"))) {
      return true;
    }
    if (href !== "/" && pathname.startsWith(href)) {
      return true;
    }
    return false;
  };

  return (
    <aside 
      className={cn(
        "flex flex-col border-r border-[#E5E5E3] bg-white transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        className
      )}
    >
      {/* Logo Area */}
      <div className="flex items-center h-16 px-4 border-b border-[#E5E5E3]">
        <div className="flex items-center gap-3 font-bold text-xl text-[#1A1A1A]">
          <div className="h-9 w-9 bg-[#1A1A1A] rounded-xl flex items-center justify-center">
            <span className="text-white font-bold">G</span>
          </div>
          {!collapsed && <span className="tracking-tight">Growlark</span>}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1">
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link 
              key={item.label} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative",
                active 
                  ? "bg-[#E8F0E8] text-[#1A1A1A]" 
                  : "text-[#737373] hover:text-[#1A1A1A] hover:bg-[#F5F5F3]"
              )}
            >
              <item.icon className={cn(
                "h-5 w-5 flex-shrink-0 transition-colors",
                active ? "text-[#1A1A1A]" : "text-[#A3A3A3] group-hover:text-[#1A1A1A]"
              )} />
              {!collapsed && <span>{item.label}</span>}
              
              {collapsed && (
                <div className="absolute left-14 bg-[#1A1A1A] px-3 py-2 rounded-lg text-xs text-white opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
        
        {/* New Dashboard Button */}
        <div className="pt-4 mt-2">
          <Link
            href="/create"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative",
              "bg-[#8B5CF6] text-white hover:bg-[#7C3AED]"
            )}
          >
            <Plus className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span>New Dashboard</span>}
            
            {collapsed && (
              <div className="absolute left-14 bg-[#1A1A1A] px-3 py-2 rounded-lg text-xs text-white opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg">
                New Dashboard
              </div>
            )}
          </Link>
        </div>
      </nav>

      {/* Bottom Actions */}
      <div className="p-3 border-t border-[#E5E5E3] space-y-1">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-[#737373] hover:text-[#1A1A1A] hover:bg-[#F5F5F3] transition-all duration-200"
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          {!collapsed && <span>Collapse</span>}
        </button>
        
        <button className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-[#737373] hover:text-[#1A1A1A] hover:bg-[#F5F5F3] transition-all duration-200">
          <Settings className="h-5 w-5 text-[#A3A3A3]" />
          {!collapsed && <span>Settings</span>}
        </button>
        
        <div className="pt-4 mt-2 border-t border-[#E5E5E3]">
          <div className="flex items-center gap-3 px-2">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#A3A3A3] to-[#737373]" />
            {!collapsed && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-[#1A1A1A] truncate">Charles</p>
                <p className="text-xs text-[#737373] truncate">charlief90@gmail.com</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};
