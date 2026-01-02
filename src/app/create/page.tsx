"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

type Step = "organization" | "tracking" | "loading";

const TIPS = [
  "Pro tip: Track competitor accounts to stay ahead of trends",
  "Did you know? Viral videos often have engagement rates above 10%",
  "Tip: Monitor posting times to optimize your content schedule",
  "Fun fact: Short-form videos under 60s tend to perform better",
  "Pro tip: Track accounts across multiple platforms for better insights",
  "Tip: Consistent posting increases your chances of going viral",
];

export default function CreatePage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("organization");
  const [organizationName, setOrganizationName] = useState("");
  const [trackingUrls, setTrackingUrls] = useState("");
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentTip, setCurrentTip] = useState(TIPS[0]);

  // Count valid URLs (non-empty lines)
  const urlCount = trackingUrls
    .split("\n")
    .filter((line) => line.trim().length > 0).length;

  // Handle organization creation
  const handleCreateOrganization = () => {
    if (organizationName.trim()) {
      setStep("tracking");
    }
  };

  // Handle tracking start
  const handleStartTracking = () => {
    if (urlCount > 0) {
      setStep("loading");
    }
  };

  // Loading animation effect
  useEffect(() => {
    if (step !== "loading") return;

    // Progress bar animation (6 seconds total)
    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 100 / 60; // 60 steps over 6 seconds (100ms each)
      });
    }, 100);

    // Rotate tips every 2 seconds
    const tipInterval = setInterval(() => {
      setCurrentTip(TIPS[Math.floor(Math.random() * TIPS.length)]);
    }, 2000);

    // Redirect after 6 seconds
    const redirectTimeout = setTimeout(() => {
      router.push("/");
    }, 6000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(tipInterval);
      clearTimeout(redirectTimeout);
    };
  }, [step, router]);

  // Step 1: Organization Name
  if (step === "organization") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FAFAF8]">
        <div className="w-full max-w-lg space-y-6 text-center">
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold text-[#1A1A1A]">
              Create Your Organization
            </h1>
            <p className="text-[#737373]">
              Set up your workspace to start tracking videos and
              <br />
              collaborating with your team.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E5E3] p-8 shadow-sm">
            <div className="space-y-4">
              <div className="text-left">
                <label className="text-sm font-medium text-[#1A1A1A]">
                  Organization Name
                </label>
                <input
                  type="text"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  placeholder="Enter organization name"
                  className="w-full mt-2 px-4 py-3 border border-[#E5E5E3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20 focus:border-[#8B5CF6] transition-all text-[#1A1A1A] placeholder:text-[#A3A3A3]"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCreateOrganization();
                  }}
                />
              </div>

              <button
                onClick={handleCreateOrganization}
                disabled={!organizationName.trim()}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-4 rounded-xl font-medium transition-all",
                  organizationName.trim()
                    ? "bg-[#1A1A1A] text-white hover:bg-[#333333]"
                    : "bg-[#A3A3A3] text-white cursor-not-allowed"
                )}
              >
                Create Organization
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Track Accounts and Videos
  if (step === "tracking") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FAFAF8]">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-2xl border border-[#E5E5E3] p-8 shadow-sm">
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-2xl font-semibold text-[#1A1A1A]">
                  Track Your Accounts and Videos
                </h1>
                <p className="text-[#737373]">
                  Add social media accounts or video links to start tracking. As
                  simple as that.
                </p>
              </div>

              <div className="space-y-3">
                <textarea
                  value={trackingUrls}
                  onChange={(e) => setTrackingUrls(e.target.value)}
                  placeholder={`https://www.tiktok.com/@answersai.com
https://www.instagram.com/oasiswaterapp
https://www.youtube.com/@YMHStudios
https://www.tiktok.com/@creator/video/123456

Paste account or video URLs here, one per line...`}
                  className="w-full h-56 px-4 py-4 border border-[#E5E5E3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20 focus:border-[#8B5CF6] transition-all text-[#1A1A1A] placeholder:text-[#A3A3A3] resize-none font-mono text-sm"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleStartTracking}
                  disabled={urlCount === 0}
                  className={cn(
                    "flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-medium transition-all min-w-[200px]",
                    urlCount > 0
                      ? "bg-[#1A1A1A] text-white hover:bg-[#333333]"
                      : "bg-[#A3A3A3] text-white cursor-not-allowed"
                  )}
                >
                  Track {urlCount} Item{urlCount !== 1 ? "s" : ""}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 3: Loading
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FAFAF8]">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Spinning Loader */}
        <div className="flex justify-center">
          <div className="relative">
            <Loader2 className="h-16 w-16 text-[#8B5CF6] animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-8 w-8 rounded-full bg-[#8B5CF6]/10" />
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-[#1A1A1A]">
            Setting up your dashboard...
          </h2>
          <p className="text-[#737373]">
            Fetching data for {urlCount} account{urlCount !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-2 bg-[#E5E5E3] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] rounded-full transition-all duration-100 ease-linear"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
          <p className="text-sm text-[#A3A3A3]">
            {Math.round(loadingProgress)}% complete
          </p>
        </div>

        {/* Tip */}
        <div className="pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-3 bg-[#F5F5F3] rounded-xl">
            <span className="text-sm font-medium text-[#8B5CF6]">💡 Tip:</span>
            <span className="text-sm text-[#737373]">{currentTip}</span>
          </div>
        </div>
      </div>
    </div>
  );
}







