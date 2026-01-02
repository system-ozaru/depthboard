import { Platform } from './video';

export type AccountStatus = 'active' | 'private' | 'deleted' | 'no_videos' | 'no_longer_exists';

export interface Account {
  id: string;
  username: string;
  platform: Platform;
  profileUrl: string;
  avatarUrl?: string;
  status: AccountStatus;
  stats: {
    outperformingRate: number;      // 0-100
    videosTracked: number;
    totalVideosTracked: number;     // for "59 / 59"
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    avgEngagementRate: number;      // 0-100
    avgVideoViews: number;
  };
  weeklyActivity: boolean[];        // 7 booleans [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
  postsLastWeek: number;
  postsPerDay: number;
  lastTracked: string; // ISO string
}







