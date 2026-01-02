import { supabase } from "@/lib/supabase";

// Avatar URL mapping for owned accounts
const ACCOUNT_AVATARS: Record<string, string> = {
  "historyinmemes": "/avatars/historyinmemes.jpg",
  "gamblers.gambling": "/avatars/gamblers.gambling.jpg",
  "gamblersdaily": "/avatars/gamblersdaily.jpg",
  "dealer": "/avatars/dealer.jpg",
  "gamblinginclips": "/avatars/gamblinginclips.jpg",
};

export interface GrowlarkPost {
  id: string;
  type: string;
  caption: string | null;
  owner_username: string;
  owner_full_name: string | null;
  likes_count: number;
  comments_count: number;
  video_view_count: number | null;
  video_play_count: number | null;
  video_duration: number | null;
  display_url: string | null;
  video_url: string | null;
  timestamp: string;
  created_at: string;
}

export interface OwnedAccount {
  username: string;
  displayName: string;
  platform: "instagram";
  avatarUrl: string;
  postCount: number;
  totalViews: number;
  totalLikes: number;
  avgEngagement: number;
  isVerified: boolean;
}

export interface ScheduledPostFromDB {
  id: string;
  accountUsername: string;
  accountDisplayName: string;
  accountAvatarUrl: string;
  platform: "instagram";
  thumbnailUrl: string | null;
  videoUrl: string | null;
  caption: string;
  scheduledFor: string;
  status: "scheduled" | "posted";
  type: "Video" | "Image";
  duration: number | null;
  views: number;
  likes: number;
  comments: number;
  engagement: number;
}

// Get avatar URL for an account
export function getAccountAvatar(username: string): string {
  return ACCOUNT_AVATARS[username] || "";
}

// Fetch all posts from growlark_posts
export async function fetchGrowlarkPosts(): Promise<GrowlarkPost[]> {
  const { data, error } = await supabase
    .from("growlark_posts")
    .select("id, type, caption, owner_username, owner_full_name, likes_count, comments_count, video_view_count, video_play_count, video_duration, display_url, video_url, timestamp, created_at")
    .order("timestamp", { ascending: false });

  if (error) {
    console.error("Error fetching growlark_posts:", error);
    return [];
  }

  return data || [];
}

// Mock metrics for accounts without real data
const MOCK_ACCOUNT_METRICS: Record<string, { views: number; likes: number; engagement: number }> = {
  "historyinmemes": { views: 45200000, likes: 3100000, engagement: 6.9 },
  "gamblers.gambling": { views: 12800000, likes: 890000, engagement: 7.2 },
  "gamblersdaily": { views: 8500000, likes: 620000, engagement: 7.5 },
  "dealer": { views: 6200000, likes: 480000, engagement: 8.1 },
  "gamblinginclips": { views: 4100000, likes: 310000, engagement: 7.8 },
};

// Get owned accounts from the posts
export function getOwnedAccounts(posts: GrowlarkPost[]): OwnedAccount[] {
  const accountMap = new Map<string, {
    username: string;
    displayName: string;
    posts: GrowlarkPost[];
  }>();

  posts.forEach(post => {
    const existing = accountMap.get(post.owner_username);
    if (existing) {
      existing.posts.push(post);
    } else {
      accountMap.set(post.owner_username, {
        username: post.owner_username,
        displayName: post.owner_full_name || post.owner_username,
        posts: [post],
      });
    }
  });

  return Array.from(accountMap.values()).map(account => {
    // Calculate real metrics
    let totalViews = account.posts.reduce((sum, p) => sum + (p.video_view_count || 0), 0);
    let totalLikes = account.posts.reduce((sum, p) => sum + (p.likes_count || 0), 0);
    const totalComments = account.posts.reduce((sum, p) => sum + (p.comments_count || 0), 0);
    
    // If no real data, use mock metrics
    const mockMetrics = MOCK_ACCOUNT_METRICS[account.username];
    if (totalViews === 0 && mockMetrics) {
      totalViews = mockMetrics.views;
      totalLikes = mockMetrics.likes;
    } else if (totalViews === 0) {
      // Generate random metrics for unknown accounts
      totalViews = Math.floor(Math.random() * 5000000) + 500000;
      totalLikes = Math.floor(totalViews * (0.06 + Math.random() * 0.04));
    }
    
    const engagement = mockMetrics?.engagement ?? 
      (totalViews > 0 ? Math.round(((totalLikes + totalComments) / totalViews) * 1000) / 10 : 5.5);

    return {
      username: account.username,
      displayName: account.displayName,
      platform: "instagram" as const,
      avatarUrl: getAccountAvatar(account.username),
      postCount: account.posts.length,
      totalViews,
      totalLikes,
      avgEngagement: engagement,
      isVerified: account.username === "historyinmemes",
    };
  }).sort((a, b) => b.totalViews - a.totalViews);
}

// Helper to create a scheduled post from a source post
function createScheduledPost(
  sourcePost: GrowlarkPost, 
  account: string, 
  scheduledDate: Date, 
  postIndex: number,
  isPast: boolean
): ScheduledPostFromDB {
  const baseViews = sourcePost.video_view_count || sourcePost.video_play_count || 100000;
  const multiplier = 0.3 + Math.random() * 2.5;
  const views = Math.floor(baseViews * multiplier);
  const engagementRate = 0.04 + Math.random() * 0.08;
  const likes = Math.floor(views * engagementRate);
  const comments = Math.floor(likes * (0.01 + Math.random() * 0.03));
  const engagement = ((likes + comments) / views) * 100;

  return {
    id: `${sourcePost.id}-${postIndex}`,
    accountUsername: `@${account}`,
    accountDisplayName: sourcePost.owner_full_name || account,
    accountAvatarUrl: getAccountAvatar(account),
    platform: "instagram",
    thumbnailUrl: sourcePost.display_url,
    videoUrl: sourcePost.video_url,
    caption: sourcePost.caption || "No caption",
    scheduledFor: scheduledDate.toISOString(),
    status: isPast ? "posted" : "scheduled",
    type: sourcePost.type as "Video" | "Image",
    duration: sourcePost.video_duration ? parseFloat(String(sourcePost.video_duration)) : null,
    views,
    likes,
    comments,
    engagement: Math.round(engagement * 10) / 10,
  };
}

// Generate scheduled posts from the real posts
// Each post/thumbnail is only used once to avoid duplicates
// All accounts get upcoming posts to ensure they are expandable
export function generateScheduledPosts(posts: GrowlarkPost[]): ScheduledPostFromDB[] {
  const accountPosts = new Map<string, GrowlarkPost[]>();
  
  // Group posts by account
  posts.forEach(post => {
    const existing = accountPosts.get(post.owner_username) || [];
    existing.push(post);
    accountPosts.set(post.owner_username, existing);
  });

  const scheduledPosts: ScheduledPostFromDB[] = [];
  const now = new Date();
  
  // Track used thumbnails to prevent duplicates
  const usedThumbnails = new Set<string>();
  
  // Get all accounts
  const accounts = Array.from(accountPosts.keys());
  
  let postIndex = 0;
  
  // Generate UPCOMING posts for ALL accounts
  // This ensures every account has upcoming posts and can be expanded
  accounts.forEach(account => {
    const accountPostList = accountPosts.get(account) || [];
    
    // Generate upcoming dates for this account (spread over next 30 days)
    const upcomingDates: Date[] = [];
    const totalPosts = accountPostList.length;
    
    // Space posts evenly over the next 30 days
    for (let i = 0; i < totalPosts; i++) {
      const daysFromNow = Math.floor((i / totalPosts) * 30) + 1;
      const date = new Date(now);
      date.setDate(date.getDate() + daysFromNow);
      // Randomize time between 6am and 11pm
      date.setHours(6 + Math.floor(Math.random() * 17), Math.floor(Math.random() * 60), 0, 0);
      upcomingDates.push(date);
    }
    
    // Create upcoming scheduled posts for this account
    accountPostList.forEach((sourcePost, idx) => {
      const thumbnailKey = sourcePost.display_url || sourcePost.id;
      
      // Skip if thumbnail already used
      if (usedThumbnails.has(thumbnailKey)) return;
      
      usedThumbnails.add(thumbnailKey);
      
      const scheduledDate = upcomingDates[idx] || new Date(now.getTime() + (idx + 1) * 24 * 60 * 60 * 1000);
      
      scheduledPosts.push(createScheduledPost(
        sourcePost,
        account,
        scheduledDate,
        postIndex,
        false // upcoming, not past
      ));
      
      postIndex++;
    });
  });

  // Sort by scheduled time
  return scheduledPosts.sort((a, b) => 
    new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime()
  );
}
