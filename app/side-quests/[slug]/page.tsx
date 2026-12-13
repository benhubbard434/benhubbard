import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sideQuests, sideQuestGround } from "@/lib/side-quests";
import { pageMetadata } from "@/lib/seo";
import BuildingThisWebsite from "./BuildingThisWebsite";
import ComingSoon from "./ComingSoon";
import Mentoring from "./Mentoring";
import PublicSpeaking from "./PublicSpeaking";
import Travel from "./Travel";
import WebsiteProjects from "./WebsiteProjects";

// Only side quests without their own page elsewhere get one here; anything
// else 404s.
const ownPages = sideQuests.filter((q) => !q.href);

export const dynamicParams = false;

export function generateStaticParams() {
  return ownPages.map((quest) => ({ slug: quest.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

/**
 * For search and link previews, where a quest has no description of its own
 * (adding one to lib/side-quests.ts would also put it on its card on /work).
 */
const SEO_DESCRIPTIONS: Record<string, string> = {
  travel: "A map of everywhere I've been, with photos from the trips.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const quest = ownPages.find((q) => q.slug === slug);
  if (!quest) return {};
  return {
    ...pageMetadata({
      title: quest.title,
      description:
        quest.description ?? SEO_DESCRIPTIONS[quest.slug] ?? `${quest.title}: one of Ben Hubbard's side quests.`,
      path: `/side-quests/${quest.slug}`,
    }),
    ...(quest.draft ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function SideQuestPage({ params }: Props) {
  const { slug } = await params;
  const quest = ownPages.find((q) => q.slug === slug);
  if (!quest) notFound();

  // Written-up quests have their own page; the rest are placeholders for now.
  if (quest.slug === "public-speaking") return <PublicSpeaking />;
  if (quest.slug === "cs-mentoring") return <Mentoring ground={sideQuestGround(quest)} />;
  if (quest.slug === "travel") return <Travel ground={sideQuestGround(quest)} />;
  if (quest.slug === "building-this-website") return <BuildingThisWebsite />;
  if (quest.slug === "website-projects") return <WebsiteProjects />;
  return <ComingSoon title={quest.title} emoji={quest.emoji} ground={sideQuestGround(quest)} />;
}
