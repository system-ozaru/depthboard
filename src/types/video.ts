export type Platform = 'tiktok' | 'instagram';

export type ViralityStatus = 'viral' | 'outperforming' | 'average' | 'underperforming';

export interface Video {
  id: string;
  thumbnailUrl: string;
  videoUrl: string;
  caption: string;
  platform: Platform;
  account: {
    id: string;
    username: string;
    avatarUrl: string;
    profileUrl: string;
  };
  metrics: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    engagementRate: number;
  };
  duration: number; // in seconds
  postedAt: string; // ISO string
  trackedAt: string; // ISO string
  viralityStatus: ViralityStatus;
  audioTrack?: {
    name: string;
    artist?: string;
  };
}

