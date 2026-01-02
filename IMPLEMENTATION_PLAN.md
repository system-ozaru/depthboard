# Shortimize Clone - Implementation Plan

## Overview

This document outlines the plan to create a clone of **Shortimize** - a social media analytics dashboard for tracking video collections from TikTok and Instagram accounts.

**Reference URL:** `https://app.shortimize.com/c/2a10R44bOGYzgN?tab=collections_videos`

---

## Website Structure & Components

### 1. Layout Architecture

**Global Structure:**
- Left sidebar navigation (collapsible)
- Main content area with header and tabbed content
- Dark theme with subtle gradients and modern aesthetics

**Header Section:**
- Collection title with platform icons
- Tab navigation (Overview, Videos, Accounts)
- Action buttons (filters, settings, export)

---

### 2. Three Main Tabs

#### Tab 1: Videos (Default)

A video grid/table displaying:
- Video thumbnail with duration overlay
- Account info (username + platform icon)
- Caption/hook text (truncated)
- Metrics: Views, Likes, Comments, Engagement Rate
- Time posted (relative format: "2 hours ago")
- Virality status badge ("Viral", "Outperforming", etc.)
- Audio track information
- Action buttons (view, download, copy link)

#### Tab 2: Overview

Analytics dashboard with sections:
- **Most Viral Videos** - Top performing content in a grid
- **Virality Median Analysis** - Statistical breakdown table
- **Duration Analysis** - Video length distribution chart
- **Metrics Breakdown** - Aggregate stats in cards
- **Video Stats** - Performance metrics over time

#### Tab 3: Accounts

Large data table with columns:
| Column | Description |
|--------|-------------|
| Account | Username + status badges (Made Private, No Longer Exists, No Videos Posted) |
| Platform | TikTok/Instagram icon with link |
| Outperforming Video Rate | Percentage of viral videos |
| Amount of Videos Tracked | Format: "X / Y" (tracked / total) |
| Total Views | Aggregate views |
| Total Likes | Aggregate likes |
| Total Comments | Aggregate comments |
| Average Engagement Rate | Percentage |
| Average Video Views | Number |
| Posts Last Week | Weekly heatmap (M T W T F S S) + count |
| Last Tracked | Timestamp |

---

## Technical Stack

### Core Technologies
- **Framework:** Next.js 14+ with App Router
- **Styling:** Tailwind CSS with custom dark theme
- **Language:** TypeScript

### Key Dependencies
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "@tanstack/react-table": "^8.0.0",
    "framer-motion": "^10.0.0",
    "lucide-react": "^0.300.0",
    "recharts": "^2.10.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  }
}
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with sidebar
│   ├── page.tsx                # Home/redirect
│   └── c/
│       └── [collectionId]/
│           └── page.tsx        # Main collection page with tabs
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Left navigation sidebar
│   │   ├── Header.tsx          # Page header with title
│   │   └── TabNavigation.tsx   # Tab switching component
│   │
│   ├── tabs/
│   │   ├── VideosTab/
│   │   │   ├── index.tsx       # Videos tab container
│   │   │   ├── VideoCard.tsx   # Individual video card
│   │   │   ├── VideoGrid.tsx   # Grid layout for videos
│   │   │   └── VideoFilters.tsx# Filter/sort controls
│   │   │
│   │   ├── OverviewTab/
│   │   │   ├── index.tsx       # Overview tab container
│   │   │   ├── ViralVideosSection.tsx
│   │   │   ├── ViralityAnalysis.tsx
│   │   │   ├── DurationChart.tsx
│   │   │   └── MetricsCards.tsx
│   │   │
│   │   └── AccountsTab/
│   │       ├── index.tsx       # Accounts tab container
│   │       ├── AccountsTable.tsx
│   │       ├── AccountRow.tsx
│   │       └── PostingHeatmap.tsx
│   │
│   ├── ui/
│   │   ├── Badge.tsx           # Status badges
│   │   ├── Button.tsx          # Button variants
│   │   ├── Card.tsx            # Card container
│   │   ├── Checkbox.tsx        # Selection checkbox
│   │   ├── DataTable.tsx       # Reusable data table
│   │   ├── Tabs.tsx            # Tab components
│   │   └── Tooltip.tsx         # Hover tooltips
│   │
│   └── shared/
│       ├── PlatformIcon.tsx    # TikTok/Instagram icons
│       ├── MetricDisplay.tsx   # Formatted metric display
│       ├── RelativeTime.tsx    # "2 hours ago" formatter
│       └── LoadingState.tsx    # Loading skeletons
│
├── data/
│   └── mockData.ts             # Sample data for development
│
├── types/
│   ├── video.ts                # Video type definitions
│   ├── account.ts              # Account type definitions
│   └── collection.ts           # Collection type definitions
│
├── lib/
│   ├── utils.ts                # Utility functions (cn, etc.)
│   └── formatters.ts           # Number formatting (1.2K, 1.5M)
│
└── styles/
    └── globals.css             # Global styles & Tailwind config
```

---

## Type Definitions

### Video

```typescript
interface Video {
  id: string;
  thumbnailUrl: string;
  videoUrl: string;
  caption: string;
  platform: 'tiktok' | 'instagram';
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
    shares?: number;
    engagementRate: number;
  };
  duration: number; // in seconds
  postedAt: Date;
  trackedAt: Date;
  viralityStatus: 'viral' | 'outperforming' | 'average' | 'underperforming';
  audioTrack?: {
    name: string;
    artist?: string;
  };
}
```

### Account

```typescript
interface Account {
  id: string;
  username: string;
  platform: 'tiktok' | 'instagram';
  profileUrl: string;
  avatarUrl?: string;
  status: 'active' | 'private' | 'deleted' | 'no_videos';
  stats: {
    outperformingRate: number;      // 0-100
    videosTracked: number;
    totalVideos: number;
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    avgEngagementRate: number;      // 0-100
    avgVideoViews: number;
  };
  weeklyActivity: boolean[];        // 7 booleans [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
  postsLastWeek: number;
  postsPerDay: number;
  lastTracked: Date;
}
```

### Collection

```typescript
interface Collection {
  id: string;
  name: string;
  description?: string;
  videoCount: number;
  accountCount: number;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## Design System

### Color Palette (Dark Theme)

```css
:root {
  /* Backgrounds */
  --bg-primary: #09090B;
  --bg-secondary: #18181B;
  --bg-tertiary: #27272A;
  --bg-elevated: #1F1F23;
  
  /* Borders */
  --border-default: #27272A;
  --border-subtle: #3F3F46;
  
  /* Text */
  --text-primary: #FAFAFA;
  --text-secondary: #A1A1AA;
  --text-muted: #71717A;
  
  /* Accent Colors */
  --accent-purple: #8B5CF6;
  --accent-blue: #3B82F6;
  --accent-gradient: linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%);
  
  /* Status Colors */
  --success: #22C55E;
  --warning: #EAB308;
  --error: #EF4444;
  --info: #3B82F6;
  
  /* Platform Colors */
  --tiktok: #FF0050;
  --instagram: #E1306C;
}
```

### Typography

```css
/* Font Family */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */

/* Use monospace for numbers */
font-family: 'JetBrains Mono', 'Fira Code', monospace;
```

### Component Styling

**Cards:**
- Background: `bg-zinc-900`
- Border: `border border-zinc-800`
- Border Radius: `rounded-xl`
- Shadow: `shadow-lg shadow-black/20`

**Buttons:**
- Primary: Purple gradient with hover state
- Secondary: Zinc background with border
- Ghost: Transparent with hover highlight

**Tables:**
- Header: Sticky, darker background
- Rows: Hover state with subtle highlight
- Zebra striping optional

---

## Key Features to Implement

### Phase 1: Foundation
- [x] Project setup (Next.js, Tailwind, TypeScript)
- [ ] Global layout with sidebar
- [ ] Dark theme configuration
- [ ] Base UI components (Button, Card, Badge)

### Phase 2: Videos Tab
- [ ] Video card component
- [ ] Video grid with responsive layout
- [ ] Platform icons (TikTok, Instagram)
- [ ] Metrics display with formatting
- [ ] Virality badges
- [ ] Relative time formatting
- [ ] Hover effects and animations

### Phase 3: Accounts Tab
- [ ] Data table with sorting
- [ ] Column header interactions
- [ ] Checkbox selection
- [ ] Weekly posting heatmap component
- [ ] Account status badges
- [ ] Platform profile links
- [ ] Pagination (if needed)

### Phase 4: Overview Tab
- [ ] Metrics cards section
- [ ] Most viral videos grid
- [ ] Virality analysis table
- [ ] Duration distribution chart
- [ ] Responsive dashboard layout

### Phase 5: Polish
- [ ] Loading states and skeletons
- [ ] Error handling
- [ ] Animations and transitions
- [ ] Mobile responsiveness
- [ ] Performance optimization

---

## Number Formatting Utility

```typescript
// lib/formatters.ts

export function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
}

export function formatPercentage(num: number): string {
  return num.toFixed(1) + '%';
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 60) return `${minutes} minutes ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
  
  return date.toLocaleDateString('en-GB');
}
```

---

## Implementation Priority

1. **Layout & Navigation** - Foundation for all content
2. **Videos Tab** - Most visible, primary feature
3. **Accounts Tab** - Complex table, high value
4. **Overview Tab** - Dashboard analytics
5. **Polish & Animations** - Final touches

---

## Notes

- All data will be mocked initially for development
- The design should be pixel-perfect to the reference
- Prioritize performance for large data sets
- Ensure accessibility standards are met
- Mobile responsiveness is secondary but should be planned for

