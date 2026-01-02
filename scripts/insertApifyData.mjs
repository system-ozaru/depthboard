import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const supabaseUrl = 'https://osxqbjfwzhpcxniktrxt.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zeHFiamZ3emhwY3huaWt0cnh0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDYzNzgyMjAsImV4cCI6MjA2MTk1NDIyMH0.Dd33QG99Wp14hpRTVHgmXuF_7rKimKcSWzuYOo9tuBw';

const supabase = createClient(supabaseUrl, supabaseKey);

// Apify run IDs for reference
const apifyRuns = [
  { file: '/tmp/apify_run1.json', runId: 'fkTfKc4mOiW29siVy' },
  { file: '/tmp/apify_run2.json', runId: 'dOZ8sUj5KgFErLBxe' },
  { file: '/tmp/apify_run3.json', runId: 'WeaYr6kjeqkInnzMY' },
];

function transformPost(post, runId) {
  return {
    id: post.id,
    type: post.type,
    shortcode: post.shortCode,
    caption: post.caption,
    hashtags: post.hashtags || [],
    mentions: post.mentions || [],
    url: post.url,
    comments_count: post.commentsCount || 0,
    likes_count: post.likesCount > 0 ? post.likesCount : 0, // Handle -1 values
    video_view_count: post.videoViewCount || null,
    video_play_count: post.videoPlayCount || null,
    video_duration: post.videoDuration || null,
    dimensions_height: post.dimensionsHeight || null,
    dimensions_width: post.dimensionsWidth || null,
    display_url: post.displayUrl,
    video_url: post.videoUrl || null,
    audio_url: post.audioUrl || null,
    owner_username: post.ownerUsername,
    owner_id: post.ownerId,
    owner_full_name: post.ownerFullName || null,
    music_artist_name: post.musicInfo?.artist_name || null,
    music_song_name: post.musicInfo?.song_name || null,
    is_comments_disabled: post.isCommentsDisabled || false,
    timestamp: post.timestamp ? new Date(post.timestamp).toISOString() : null,
    input_url: post.inputUrl || null,
    apify_run_id: runId,
    raw_data: post, // Store full raw data
  };
}

async function insertData() {
  let totalInserted = 0;
  let totalSkipped = 0;

  for (const { file, runId } of apifyRuns) {
    console.log(`\nProcessing ${file} (Run ID: ${runId})...`);
    
    const rawData = fs.readFileSync(file, 'utf-8');
    const posts = JSON.parse(rawData);
    
    console.log(`Found ${posts.length} posts`);

    for (const post of posts) {
      const transformedPost = transformPost(post, runId);
      
      const { error } = await supabase
        .from('growlark_posts')
        .upsert(transformedPost, { onConflict: 'id' });

      if (error) {
        console.error(`Error inserting post ${post.id}:`, error.message);
        totalSkipped++;
      } else {
        totalInserted++;
      }
    }

    console.log(`Completed ${file}`);
  }

  console.log(`\n✅ Done! Inserted: ${totalInserted}, Skipped: ${totalSkipped}`);
}

insertData().catch(console.error);







