import type { Metadata } from "next";

/**
 * Titles, descriptions and link previews for every public page.
 *
 * Next merges metadata shallowly: a page that sets `openGraph` replaces the
 * layout's whole `openGraph`, image and all. So rather than set previews in
 * the layout, every page builds its metadata here, which keeps the site name,
 * locale and fallback image on each one.
 */

export const SITE_URL = "https://benhubbard.co.uk";
export const SITE_NAME = "Ben Hubbard";
export const SITE_DESCRIPTION =
  "Customer Success at Ashby by day, parkrun regular by weekend, and tinkering at night. Ben Hubbard's corner of the internet.";

/** 1200×630, cropped from the home page photo. */
const DEFAULT_IMAGE = { url: "/images/og.jpg", width: 1200, height: 630, alt: "Ben Hubbard" };

type PageSeo = {
  /** Shown before " — Ben Hubbard" (see the template in app/layout.tsx). */
  title: string;
  /** Used whole instead, with no " — Ben Hubbard" added. For the home page. */
  absoluteTitle?: string;
  description: string;
  /** The page's own address, e.g. "/running". Also its canonical URL. */
  path: string;
  /** A path under /public or a full URL; the home page photo if left out. */
  image?: string;
  /** For blog posts. */
  article?: { publishedTime?: string };
};

export function pageMetadata({ title, absoluteTitle, description, path, image, article }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ?? `${title} — ${SITE_NAME}`;
  const images = image ? [{ url: image, alt: title }] : [DEFAULT_IMAGE];
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_GB",
      images,
      ...(article
        ? { type: "article", publishedTime: article.publishedTime, authors: [SITE_NAME] }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

/** The first ~155 characters of a post's text, cut at a word, for its description. */
export function excerpt(html: string, max = 155): string {
  const text = html
    .replace(/<(script|style|figure)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#39;|&rsquo;|&lsquo;/gi, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&[a-z]+;|&#\d+;/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

/** The first image in a post's HTML, used as its link preview. */
export function firstImage(html: string): string | undefined {
  return html.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
}

/**
 * Who the site is about, for search engines (schema.org Person). Rendered on
 * the home page; the profiles match the links in the nav.
 */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}${DEFAULT_IMAGE.url}`,
  jobTitle: "Manager, Dedicated Customer Success (EMEA)",
  worksFor: { "@type": "Organization", name: "Ashby", url: "https://www.ashbyhq.com" },
  sameAs: [
    "https://uk.linkedin.com/in/benhubbard434",
    "https://bsky.app/profile/benhubbard.co.uk",
    "https://www.strava.com/athletes/938645",
  ],
};

/** For a <script type="application/ld+json">, with `<` escaped so it can't close the tag. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
