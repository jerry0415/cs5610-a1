import type { PazzaPost } from "../types";

export type PostBucket = {
  key: string;
  title: string;
  posts: PazzaPost[];
};

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

// Find the start of the week for any given date
function startOfWeek(d: Date) {
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const monday = startOfDay(d);
  monday.setDate(monday.getDate() + diff);
  return monday;
}

// Format the date as MM/DD
function formatMD(d: Date) {
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

// Get the title for a week
function weekTitle(weekStart: Date) {
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6); // Sunday
  return `${formatMD(weekStart)} - ${formatMD(weekEnd)}`;
}

export function groupPostsByTime(posts: PazzaPost[]): PostBucket[] {
  // get today, yesterday, and last week
  const now = new Date();
  const today = startOfDay(now);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const lastWeekStart = new Date(today);
  lastWeekStart.setDate(lastWeekStart.getDate() - 7);

  const todayPosts: PazzaPost[] = [];
  const yesterdayPosts: PazzaPost[] = [];
  const lastWeekPosts: PazzaPost[] = [];

  // order posts are keyed by week start date
  const older = new Map<string, { title: string; posts: PazzaPost[] }>();

  for (const post of posts) {
    const created = startOfDay(new Date(post.createdAt));

    if (created.getTime() === today.getTime()) {
      todayPosts.push(post);
    } else if (created.getTime() === yesterday.getTime()) {
      yesterdayPosts.push(post);
    } else if (created >= lastWeekStart && created < yesterday) {
      // tweak this range if "last week" should mean calendar week
      lastWeekPosts.push(post);
    } else {
      // target week start date
      const ws = startOfWeek(created);

      // get a stable key like 2026-01-07
      const key = ws.toISOString().slice(0, 10);
      if (!older.has(key)) {
        older.set(key, { title: weekTitle(ws), posts: [] });
      }
      older.get(key)!.posts.push(post);
    }
  }

  const buckets: PostBucket[] = [];
  if (todayPosts.length)
    buckets.push({ key: "today", title: "Today", posts: todayPosts });
  if (yesterdayPosts.length)
    buckets.push({
      key: "yesterday",
      title: "Yesterday",
      posts: yesterdayPosts,
    });
  if (lastWeekPosts.length)
    buckets.push({ key: "lastWeek", title: "Last Week", posts: lastWeekPosts });

  // entries are already in the shape we need, so just add them to the buckets
  [...older.entries()]
    // chronologically reverse order
    .sort(([a], [b]) => (a < b ? 1 : -1))
    // adding the key and title to the bucket
    .forEach(([key, { title, posts: weekPosts }]) => {
      buckets.push({ key, title, posts: weekPosts });
    });

  return buckets;
}
