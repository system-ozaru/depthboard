"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

// Mock audience data
const ageData = [
  { name: "13-17", value: 8, color: "#BBF7D0" },
  { name: "18-24", value: 35, color: "#16A34A" },
  { name: "25-34", value: 32, color: "#22C55E" },
  { name: "35-44", value: 15, color: "#4ADE80" },
  { name: "45-54", value: 7, color: "#86EFAC" },
  { name: "55+", value: 3, color: "#DCFCE7" },
];

const genderData = [
  { name: "Female", value: 58, color: "#EC4899" },
  { name: "Male", value: 39, color: "#3B82F6" },
  { name: "Other", value: 3, color: "#A3A3A3" },
];

const countryData = [
  { name: "United States", value: 32 },
  { name: "United Kingdom", value: 18 },
  { name: "Canada", value: 12 },
  { name: "Australia", value: 9 },
  { name: "Germany", value: 7 },
  { name: "France", value: 5 },
  { name: "Brazil", value: 4 },
  { name: "Others", value: 13 },
];

const activeHoursData = [
  { hour: "6AM", users: 12 },
  { hour: "9AM", users: 45 },
  { hour: "12PM", users: 68 },
  { hour: "3PM", users: 55 },
  { hour: "6PM", users: 82 },
  { hour: "9PM", users: 95 },
  { hour: "12AM", users: 38 },
];

const interestsData = [
  { name: "Fashion & Style", value: 28, color: "#EC4899" },
  { name: "Fitness & Health", value: 22, color: "#16A34A" },
  { name: "Travel", value: 18, color: "#3B82F6" },
  { name: "Food & Cooking", value: 15, color: "#F59E0B" },
  { name: "Tech & Gaming", value: 10, color: "#8B5CF6" },
  { name: "Other", value: 7, color: "#A3A3A3" },
];

interface PieChartCardProps {
  title: string;
  data: Array<{ name: string; value: number; color: string }>;
}

const PieChartCard = ({ title, data }: PieChartCardProps) => {
  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { name: string; value: number } }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-[#E5E5E3] rounded-xl p-3 shadow-lg">
          <p className="text-sm font-medium text-[#1A1A1A]">{payload[0].payload.name}</p>
          <p className="text-sm text-[#737373]">{payload[0].payload.value}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">{title}</h4>
      <div className="h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-2">
        {data.slice(0, 4).map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-[#737373] truncate">{item.name}</span>
            <span className="text-xs font-medium text-[#1A1A1A]">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CountryBarChart = () => {
  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">Top Countries</h4>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={countryData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E3" horizontal={true} vertical={false} />
            <XAxis type="number" stroke="#A3A3A3" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#A3A3A3"
              fontSize={11}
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
              formatter={(value: number) => [`${value}%`, "Audience"]}
            />
            <Bar dataKey="value" fill="#16A34A" radius={[0, 4, 4, 0]} barSize={16} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const ActiveHoursChart = () => {
  return (
    <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
      <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">Most Active Hours</h4>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={activeHoursData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E3" vertical={false} />
            <XAxis dataKey="hour" stroke="#A3A3A3" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#A3A3A3" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E5E3",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              formatter={(value: number) => [`${value}%`, "Active Users"]}
            />
            <Bar dataKey="users" fill="#8B5CF6" radius={[4, 4, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-[#737373] text-center mt-2">Peak activity at 9PM local time</p>
    </div>
  );
};

export const AudienceSegments = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#1A1A1A]">Audience Insights</h3>
        <span className="text-sm text-[#737373]">Based on aggregated data</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <PieChartCard title="Age Distribution" data={ageData} />
        <PieChartCard title="Gender" data={genderData} />
        <CountryBarChart />
        <ActiveHoursChart />
      </div>

      <div className="rounded-2xl border border-[#E5E5E3] bg-white p-6">
        <h4 className="text-base font-semibold text-[#1A1A1A] mb-4">Audience Interests</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {interestsData.map((interest) => (
            <div
              key={interest.name}
              className="p-4 rounded-xl border border-[#E5E5E3] hover:border-[#D5D5D3] transition-colors"
            >
              <div
                className="w-10 h-10 rounded-full mb-3 flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: interest.color }}
              >
                {interest.value}%
              </div>
              <p className="text-sm font-medium text-[#1A1A1A]">{interest.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};




