import type { MetadataRoute } from "next";
import { sideQuests } from "@/lib/side-quests";
import { SITE_URL } from "@/lib/seo";
import { getSupabase } from "@/lib/supabase";

/** Rebuilt hourly, so a newly published post shows up without a deploy. */
export const revalidate = 3600;

const PAGES = ["/", "/work", "/running", "/music", "/blog", "/contact", "/privacy", "/ai-usage", "/style"];

async function publishedPosts(): Promise<{ slug: string; date: string }[]> {
  try {
    const { data } = await getSupabase()
      .from("blog_posts")
      .select("slug, date")
      .eq("published", true)
      .order("date", { ascending: false });
    return data ?? [];
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Side quests with a page of their own, written up rather than placeholders.
  const quests = sideQuests.filter((q) => !q.href && !q.draft).map((q) => `/side-quests/${q.slug}`);
  const posts = await publishedPosts();

  return [
    ...[...PAGES, ...quests].map((path) => ({ url: `${SITE_URL}${path}` })),
    ...posts.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.date })),
  ];
}
