"use client";

import React, { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { X } from "lucide-react";

interface ColumnGroup {
  name: string;
  columns: { id: string; label: string }[];
}

const columnGroups: ColumnGroup[] = [
  {
    name: "Video",
    columns: [
      { id: "account", label: "Account" },
      { id: "platform", label: "Platform" },
      { id: "thumbnail", label: "Thumbnail" },
      { id: "videoTitle", label: "Video Title" },
    ],
  },
  {
    name: "Performance",
    columns: [
      { id: "views", label: "Views" },
      { id: "likes", label: "Likes" },
      { id: "comments", label: "Comments" },
      { id: "saves", label: "Saves" },
      { id: "shares", label: "Shares" },
      { id: "totalEngagement", label: "Total Engagement" },
      { id: "engagementRate", label: "Engagement Rate" },
      { id: "viewsPerformance", label: "Views Performance" },
      { id: "viewsToday", label: "Views Today" },
      { id: "viewsLast7Days", label: "Views Last 7 days" },
    ],
  },
  {
    name: "Growlark",
    columns: [
      { id: "firstTracked", label: "First Tracked" },
      { id: "lastTracked", label: "Last Tracked" },
      { id: "collections", label: "Collections" },
    ],
  },
  {
    name: "Video Meta Data",
    columns: [
      { id: "uploaded", label: "Uploaded" },
      { id: "length", label: "Length" },
      { id: "song", label: "Song" },
      { id: "hashtags", label: "Hashtags" },
    ],
  },
];

interface AddColumnsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedColumns: string[];
  onApply: (columns: string[]) => void;
}

export const AddColumnsModal = ({ isOpen, onClose, selectedColumns, onApply }: AddColumnsModalProps) => {
  const [tempSelected, setTempSelected] = useState<string[]>(selectedColumns);

  useEffect(() => {
    setTempSelected(selectedColumns);
  }, [selectedColumns, isOpen]);

  if (!isOpen) return null;

  const toggleColumn = (columnId: string) => {
    setTempSelected((prev) =>
      prev.includes(columnId)
        ? prev.filter((id) => id !== columnId)
        : [...prev, columnId]
    );
  };

  const handleReset = () => {
    // Default columns
    setTempSelected(["account", "platform", "thumbnail", "videoTitle", "views", "likes", "comments", "engagementRate", "viewsPerformance", "uploaded"]);
  };

  const handleSelectAll = () => {
    const allColumns = columnGroups.flatMap((group) => group.columns.map((col) => col.id));
    setTempSelected(allColumns);
  };

  const handleApply = () => {
    onApply(tempSelected);
    onClose();
  };

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl border border-[#E5E5E3] shadow-xl z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#E5E5E3]">
        <h3 className="text-lg font-semibold text-[#1A1A1A]">Add Columns</h3>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-sm text-[#6366F1] border border-[#E5E5E3] rounded-lg hover:bg-[#F5F5F3]">
            Add Custom Column
          </button>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-[#F5F5F3]">
            <X className="h-5 w-5 text-[#737373]" />
          </button>
        </div>
      </div>

      {/* Column Groups */}
      <div className="max-h-[400px] overflow-y-auto p-4 space-y-6">
        {columnGroups.map((group) => (
          <div key={group.name}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-medium text-[#1A1A1A]">{group.name}</span>
              <span className="px-2 py-0.5 bg-[#F5F5F3] rounded text-xs text-[#737373]">
                {group.columns.length}
              </span>
            </div>
            <div className="space-y-3">
              {group.columns.map((column) => (
                <label
                  key={column.id}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <Checkbox
                    checked={tempSelected.includes(column.id)}
                    onCheckedChange={() => toggleColumn(column.id)}
                  />
                  <span className={`text-sm ${tempSelected.includes(column.id) ? "text-[#6366F1]" : "text-[#1A1A1A]"}`}>
                    {column.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-4 border-t border-[#E5E5E3]">
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-4 py-2 text-sm text-[#1A1A1A] border border-[#E5E5E3] rounded-lg hover:bg-[#F5F5F3]"
          >
            Reset
          </button>
          <button
            onClick={handleSelectAll}
            className="px-4 py-2 text-sm text-[#1A1A1A] border border-[#E5E5E3] rounded-lg hover:bg-[#F5F5F3]"
          >
            All
          </button>
        </div>
        <button
          onClick={handleApply}
          className="px-4 py-2 text-sm text-white bg-[#6366F1] rounded-lg hover:bg-[#5558DD] disabled:opacity-50"
        >
          Apply Changes
        </button>
      </div>
    </div>
  );
};







