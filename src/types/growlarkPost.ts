// Database schema type for growlark_posts
export interface GrowlarkPost {
  id: string;
  type: 'Video' | 'Image' | 'Sidecar';
  shortcode: string;
  caption: string | null;
  hashtags: string[];
  mentions: string[];
  url: string;
  comments_count: number;
  likes_count: number;
  video_view_count: number | null;
  video_play_count: number | null;
  video_duration: number | null;
  dimensions_height: number | null;
  dimensions_width: number | null;
  display_url: string | null;
  video_url: string | null;
  audio_url: string | null;
  owner_username: string;
  owner_id: string;
  owner_full_name: string | null;
  music_artist_name: string | null;
  music_song_name: string | null;
  is_comments_disabled: boolean;
  shares_count: number;
  saves_count: number;
  timestamp: string | null;
  input_url: string | null;
  apify_run_id: string | null;
  raw_data: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

