import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import WorkClient from "./WorkClient";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Twelve years in customer success, from PAYMILL to Ashby, plus the side quests: speaking, mentoring, travel and building things.",
  path: "/work",
});

type Props = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function WorkPage({ searchParams }: Props) {
  // Awaiting searchParams renders the page per request, so the first paint
  // already shows the right tab. Tab switches after that happen client-side.
  await searchParams;
  return <WorkClient />;
}
