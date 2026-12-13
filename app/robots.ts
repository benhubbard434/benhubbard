import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// The secret santa and the website brief are deliberately not disallowed
// here: they send noindex themselves, and a crawler that's kept out can't
// read that, so it may still list the bare address if something links to it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
