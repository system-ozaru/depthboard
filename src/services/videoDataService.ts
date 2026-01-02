import { supabase } from '@/lib/supabase';
import { Video, ViralityStatus } from '@/types/video';
import { Account } from '@/types/account';
import { GrowlarkPost } from '@/types/growlarkPost';
import { getProxiedImageUrl } from '@/lib/imageProxy';

/**
 * Calculate virality status based on engagement metrics
 */
function calculateViralityStatus(
  views: number,
  likes: number,
  avgViews: number
): ViralityStatus {
  const engagementRate = views > 0 ? (likes / views) * 100 : 0;

  if (views > avgViews * 3 || engagementRate > 10) {
    return 'viral';
  }
  if (views > avgViews * 1.5 || engagementRate > 5) {
    return 'outperforming';
  }
  if (views < avgViews * 0.5 || engagementRate < 2) {
    return 'underperforming';
  }
  return 'average';
}

/**
 * Transform a GrowlarkPost to the frontend Video type
 */
function transformToVideo(post: GrowlarkPost, avgViews: number): Video {
  const views = post.video_view_count || post.video_play_count || post.likes_count * 10;
  const engagementRate =
    views > 0 ? ((post.likes_count + post.comments_count) / views) * 100 : 0;

  return {
    id: post.id,
    thumbnailUrl: getProxiedImageUrl(post.display_url) || '',
    videoUrl: post.video_url || post.url,
    caption: post.caption || '',
    platform: 'instagram', // All data is from Instagram
    account: {
      id: post.owner_id,
      username: post.owner_username,
      avatarUrl: '',
      profileUrl: `https://www.instagram.com/${post.owner_username}`,
    },
    metrics: {
      views,
      likes: post.likes_count,
      comments: post.comments_count,
      shares: post.shares_count || 0,
      saves: post.saves_count || 0,
      engagementRate: Math.round(engagementRate * 10) / 10,
    },
    duration: post.video_duration || 0,
    postedAt: post.timestamp || new Date().toISOString(),
    trackedAt: post.created_at,
    viralityStatus: calculateViralityStatus(views, post.likes_count, avgViews),
    audioTrack: post.music_artist_name
      ? {
          name: post.music_song_name || 'Original Sound',
          artist: post.music_artist_name,
        }
      : undefined,
  };
}

/**
 * Fetch all videos from Supabase and transform to frontend format
 */
export async function fetchVideos(): Promise<Video[]> {
  const { data, error } = await supabase
    .from('growlark_posts')
    .select('*')
    .order('timestamp', { ascending: false });

  if (error) {
    console.error('Error fetching videos:', error);
    return [];
  }

  const posts = data as GrowlarkPost[];

  // Calculate average views for virality calculation
  const totalViews = posts.reduce(
    (sum, p) => sum + (p.video_view_count || p.video_play_count || p.likes_count * 10),
    0
  );
  const avgViews = posts.length > 0 ? totalViews / posts.length : 1000;

  return posts.map((post) => transformToVideo(post, avgViews));
}

/**
 * Fetch aggregated account stats from the posts
 */
export async function fetchAccounts(): Promise<Account[]> {
  const { data, error } = await supabase
    .from('growlark_posts')
    .select('*')
    .order('timestamp', { ascending: false });

  if (error) {
    console.error('Error fetching posts for accounts:', error);
    return [];
  }

  const posts = data as GrowlarkPost[];

  // Group by owner_username
  const accountMap = new Map<string, GrowlarkPost[]>();
  for (const post of posts) {
    const existing = accountMap.get(post.owner_username) || [];
    existing.push(post);
    accountMap.set(post.owner_username, existing);
  }

  // Calculate average views across all posts for virality reference
  const allViews = posts.map(
    (p) => p.video_view_count || p.video_play_count || p.likes_count * 10
  );
  const globalAvgViews = allViews.reduce((a, b) => a + b, 0) / (allViews.length || 1);

  // Transform to Account type
  const accounts: Account[] = [];

  for (const [username, userPosts] of accountMap) {
    const totalViews = userPosts.reduce(
      (sum, p) => sum + (p.video_view_count || p.video_play_count || p.likes_count * 10),
      0
    );
    const totalLikes = userPosts.reduce((sum, p) => sum + p.likes_count, 0);
    const totalComments = userPosts.reduce((sum, p) => sum + p.comments_count, 0);

    const outperformingCount = userPosts.filter((p) => {
      const views = p.video_view_count || p.video_play_count || p.likes_count * 10;
      return views > globalAvgViews * 1.5;
    }).length;

    const avgEngagement =
      totalViews > 0 ? ((totalLikes + totalComments) / totalViews) * 100 : 0;

    // Get posts from last week for activity calculation
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const recentPosts = userPosts.filter(
      (p) => p.timestamp && new Date(p.timestamp) > oneWeekAgo
    );

    // Calculate weekly activity (which days had posts)
    const weeklyActivity = [false, false, false, false, false, false, false];
    for (const p of recentPosts) {
      if (p.timestamp) {
        const day = new Date(p.timestamp).getDay();
        // Convert Sunday (0) to end, Monday (1) to start
        const idx = day === 0 ? 6 : day - 1;
        weeklyActivity[idx] = true;
      }
    }

    const latestPost = userPosts[0];

    accounts.push({
      id: latestPost.owner_id,
      username: username,
      platform: 'instagram',
      profileUrl: `https://www.instagram.com/${username}`,
      avatarUrl: undefined,
      status: 'active',
      stats: {
        outperformingRate:
          userPosts.length > 0
            ? Math.round((outperformingCount / userPosts.length) * 100)
            : 0,
        videosTracked: userPosts.length,
        totalVideosTracked: userPosts.length,
        totalViews,
        totalLikes,
        totalComments,
        avgEngagementRate: Math.round(avgEngagement * 10) / 10,
        avgVideoViews: Math.round(totalViews / userPosts.length),
      },
      weeklyActivity,
      postsLastWeek: recentPosts.length,
      postsPerDay: Math.round((recentPosts.length / 7) * 10) / 10,
      lastTracked: latestPost.created_at,
    });
  }

  // Sort by total views
  return accounts.sort((a, b) => b.stats.totalViews - a.stats.totalViews);
}

/**
 * Get total counts for the collection header
 */
export async function fetchCollectionStats(): Promise<{
  videoCount: number;
  accountCount: number;
}> {
  const { data, error } = await supabase
    .from('growlark_posts')
    .select('owner_username');

  if (error) {
    console.error('Error fetching collection stats:', error);
    return { videoCount: 0, accountCount: 0 };
  }

  const uniqueAccounts = new Set(data.map((d) => d.owner_username));

  return {
    videoCount: data.length,
    accountCount: uniqueAccounts.size,
  };
}

