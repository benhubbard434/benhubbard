/**
 * What AI contributed to a given page, surfaced in the AI tray.
 *
 * Static pages are recorded here, beside the code they describe. Blog posts
 * carry their own values on the row instead, since the content categories are
 * the ones that genuinely vary post to post.
 */

export type AiLevel = "none" | "some" | "mostly" | "all";

export type AiCategory = {
  level: AiLevel;
  /** One line of specifics. A level on its own says too little to be honest. */
  note: string;
  /** Optional link; `text` is the part of the note that becomes the link. */
  link?: { text: string; href: string };
};

export type AiProvenance = {
  code: AiCategory;
  words: AiCategory;
  media: AiCategory;
  other: AiCategory;
};

/** Rendered in this order, four across. */
export const AI_CATEGORIES: { key: keyof AiProvenance; label: string }[] = [
  { key: "code", label: "Code" },
  { key: "words", label: "Words" },
  { key: "media", label: "Images & video" },
  { key: "other", label: "Other" },
];

export const AI_LEVEL_LABEL: Record<AiLevel, string> = {
  none: "None",
  some: "Some",
  mostly: "Mostly",
  all: "All",
};

/**
 * Everything the site shares. Pages below override only what differs, so a
 * claim that holds everywhere is stated once.
 */
const SITEWIDE: AiProvenance = {
  code: { level: "mostly", note: "Built by pairing with Claude Code." },
  words: { level: "none", note: "Written start to finish by me." },
  media: { level: "none", note: "My own photography, or credited stock." },
  other: { level: "some", note: "Alt text and page metadata." },
};

/** Only pages that differ from the sitewide claims above. */
const PAGES: Record<string, Partial<AiProvenance>> = {
  "/": {
    words: { level: "mostly", note: "Lobby copy drafted by Claude from facts elsewhere on the site, until I rewrite it." },
  },
  "/side-quests/public-speaking": {
    words: { level: "some", note: "Copy taken from the talk, with AI." },
    media: { level: "none", note: "Talk recording by Ashby, embedded from YouTube." },
  },
  "/running": {
    media: {
      level: "none",
      note: "Photography by professional photographers, mostly @simonrphoto.",
      link: { text: "@simonrphoto", href: "https://www.instagram.com/simonrphoto/" },
    },
  },
  "/side-quests/building-this-website": {
    words: { level: "mostly", note: "Drafted with Claude from the site's git history." },
  },
  "/side-quests/website-projects": {
    words: { level: "mostly", note: "Placeholder copy by Claude, until the projects are written up." },
  },
  "/side-quests/cs-mentoring": {
    words: { level: "some", note: "Copy drawn from jointangent.com, with AI." },
  },
};

/**
 * A page's provenance, falling back to the sitewide claims. Posts pass their
 * own values through `overrides` rather than being listed above.
 */
export function provenanceFor(
  pathname: string,
  overrides?: Partial<AiProvenance> | null
): AiProvenance {
  const page = PAGES[pathname] ?? {};
  return { ...SITEWIDE, ...page, ...(overrides ?? {}) };
}

/** The provenance columns as stored on a post row. */
type AiProvenanceRow = {
  [K in `ai_${keyof AiProvenance}_level`]?: AiLevel | null;
} & {
  [K in `ai_${keyof AiProvenance}_note`]?: string | null;
};

/**
 * A post's own claims, taken off its row. A category is only included when
 * both halves are present — a null level means the post makes no claim of its
 * own there and should inherit, rather than assert that AI did nothing.
 */
export function provenanceFromRow(row: AiProvenanceRow): Partial<AiProvenance> {
  const claims: Partial<AiProvenance> = {};
  for (const { key } of AI_CATEGORIES) {
    const level = row[`ai_${key}_level`];
    const note = row[`ai_${key}_note`];
    if (level && note) claims[key] = { level, note };
  }
  return claims;
}
