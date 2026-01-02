import { OwnedAccount, ScheduledPost } from "@/types/ownedAccount";

export const OWNED_ACCOUNTS: OwnedAccount[] = [
  {
    id: "1",
    username: "@growlark_official",
    displayName: "Growlark",
    platform: "tiktok",
    avatarUrl: "",
    followers: 125400,
    following: 342,
    totalPosts: 87,
    avgEngagement: 8.5,
    lastPostDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    isVerified: true,
    status: "active",
  },
  {
    id: "2",
    username: "@growlark",
    displayName: "Growlark",
    platform: "instagram",
    avatarUrl: "",
    followers: 89200,
    following: 156,
    totalPosts: 234,
    avgEngagement: 6.2,
    lastPostDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    isVerified: true,
    status: "active",
  },
  {
    id: "3",
    username: "@GrowlarkHQ",
    displayName: "Growlark HQ",
    platform: "youtube",
    avatarUrl: "",
    followers: 45600,
    following: 23,
    totalPosts: 156,
    avgEngagement: 4.8,
    lastPostDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    isVerified: false,
    status: "active",
  },
  {
    id: "4",
    username: "@growlark",
    displayName: "Growlark",
    platform: "twitter",
    avatarUrl: "",
    followers: 23100,
    following: 891,
    totalPosts: 1234,
    avgEngagement: 3.2,
    lastPostDate: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(),
    isVerified: true,
    status: "active",
  },
];

// Generate upcoming posts for the next 7 days
const generateScheduledPosts = (): ScheduledPost[] => {
  const posts: ScheduledPost[] = [];
  const now = new Date();
  
  const postTemplates = [
    { caption: "🚀 Big announcement coming soon! Stay tuned...", type: "video" as const },
    { caption: "Behind the scenes of our latest campaign 📸", type: "carousel" as const },
    { caption: "Tips for growing your social presence in 2024 💡", type: "video" as const },
    { caption: "Thank you for 100K followers! 🎉", type: "image" as const },
    { caption: "New feature drop! Check out what's new ✨", type: "video" as const },
    { caption: "Weekly Q&A - Drop your questions below 👇", type: "story" as const },
    { caption: "The secret to viral content revealed 🔥", type: "video" as const },
    { caption: "Collaboration announcement with @partner 🤝", type: "image" as const },
  ];

  // Today's posts
  posts.push({
    id: "post-1",
    accountId: "1",
    accountUsername: "@growlark_official",
    platform: "tiktok",
    thumbnailUrl: "",
    caption: "🚀 Big announcement coming soon! Stay tuned for something amazing...",
    scheduledFor: new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
    status: "scheduled",
    type: "video",
    duration: 45,
  });

  posts.push({
    id: "post-2",
    accountId: "2",
    accountUsername: "@growlark",
    platform: "instagram",
    thumbnailUrl: "",
    caption: "Behind the scenes of our latest photoshoot 📸✨",
    scheduledFor: new Date(now.getTime() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
    status: "scheduled",
    type: "carousel",
  });

  posts.push({
    id: "post-3",
    accountId: "4",
    accountUsername: "@growlark",
    platform: "twitter",
    thumbnailUrl: "",
    caption: "Thread: 10 tips for growing your social media presence in 2024 🧵",
    scheduledFor: new Date(now.getTime() + 6 * 60 * 60 * 1000).toISOString(), // 6 hours from now
    status: "scheduled",
    type: "image",
  });

  // Tomorrow's posts
  posts.push({
    id: "post-4",
    accountId: "1",
    accountUsername: "@growlark_official",
    platform: "tiktok",
    thumbnailUrl: "",
    caption: "The algorithm hack that got us 1M views 🔥",
    scheduledFor: new Date(now.getTime() + 24 * 60 * 60 * 1000 + 10 * 60 * 60 * 1000).toISOString(),
    status: "scheduled",
    type: "video",
    duration: 60,
  });

  posts.push({
    id: "post-5",
    accountId: "3",
    accountUsername: "@GrowlarkHQ",
    platform: "youtube",
    thumbnailUrl: "",
    caption: "Complete Guide: Social Media Strategy for 2024",
    scheduledFor: new Date(now.getTime() + 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000).toISOString(),
    status: "scheduled",
    type: "video",
    duration: 720,
  });

  // Day after tomorrow
  posts.push({
    id: "post-6",
    accountId: "2",
    accountUsername: "@growlark",
    platform: "instagram",
    thumbnailUrl: "",
    caption: "New Reel: Day in the life at Growlark HQ 🏢",
    scheduledFor: new Date(now.getTime() + 48 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000).toISOString(),
    status: "scheduled",
    type: "video",
    duration: 30,
  });

  // Draft posts
  posts.push({
    id: "post-7",
    accountId: "1",
    accountUsername: "@growlark_official",
    platform: "tiktok",
    thumbnailUrl: "",
    caption: "[Draft] Product showcase video",
    scheduledFor: "",
    status: "draft",
    type: "video",
    duration: 45,
  });

  posts.push({
    id: "post-8",
    accountId: "2",
    accountUsername: "@growlark",
    platform: "instagram",
    thumbnailUrl: "",
    caption: "[Draft] Upcoming collaboration announcement",
    scheduledFor: "",
    status: "draft",
    type: "image",
  });

  return posts;
};

export const SCHEDULED_POSTS: ScheduledPost[] = generateScheduledPosts();







