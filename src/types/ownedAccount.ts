export interface OwnedAccount {
  id: string;
  username: string;
  displayName: string;
  platform: "tiktok" | "instagram" | "youtube" | "twitter" | "facebook" | "snapchat";
  avatarUrl: string;
  followers: number;
  following: number;
  totalPosts: number;
  avgEngagement: number;
  lastPostDate: string;
  isVerified: boolean;
  status: "active" | "paused" | "pending";
}

export interface ScheduledPost {
  id: string;
  accountId: string;
  accountUsername: string;
  platform: "tiktok" | "instagram" | "youtube" | "twitter" | "facebook" | "snapchat";
  thumbnailUrl: string;
  caption: string;
  scheduledFor: string;
  status: "scheduled" | "draft" | "published" | "failed";
  type: "video" | "image" | "carousel" | "story";
  duration?: number;
}







