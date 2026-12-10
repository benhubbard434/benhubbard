/**
 * The home page is the museum's lobby: a map of the rooms, a hall of fame and
 * a front desk for anyone who wants to hire me. Every fact here is taken from
 * elsewhere on the site, so when one changes there, change it here too.
 */

import { places } from "./travel";

export type Room = {
  title: string;
  href: string;
  /** The one figure on the room's label. */
  stat: string;
  blurb: string;
  ground: string;
  ink: string;
};

const countries = new Set(places.map((p) => p.country)).size;

export const rooms: Room[] = [
  {
    title: "Work",
    href: "/work",
    stat: "Since 2014",
    blurb: "Customer success at Ashby, Bird, GatherContent and PAYMILL.",
    ground: "#473bce",
    ink: "#fff",
  },
  {
    title: "Running",
    href: "/running",
    stat: "19:39",
    blurb: "My 5k PB. Plus marathons, parkruns and the odd triathlon.",
    ground: "#04F06A",
    ink: "#111",
  },
  {
    title: "Speaking",
    href: "/side-quests/public-speaking",
    stat: "Ashby One",
    blurb: "Launching Ashby's first EMEA Talent Trends report on stage in London.",
    ground: "#FFD400",
    ink: "#111",
  },
  {
    title: "Mentoring",
    href: "/side-quests/cs-mentoring",
    stat: "Tangent",
    blurb: "Helping people from low-income backgrounds get into tech.",
    ground: "#00D9E0",
    ink: "#111",
  },
  {
    title: "Travel",
    href: "/side-quests/travel",
    stat: `${countries} countries`,
    blurb: "Every place I've been, pinned on a map with photos.",
    ground: "#FF4FD8",
    ink: "#111",
  },
  {
    title: "Music",
    href: "/music",
    stat: "Ten a month",
    blurb: "The ten tracks I've had on repeat, refreshed monthly(ish).",
    ground: "#C8FF00",
    ink: "#111",
  },
  {
    title: "Writing",
    href: "/blog",
    stat: "Since 2016",
    blurb: "Customer success, work, making things and the odd Yorkshire pudding.",
    ground: "#FF6B00",
    ink: "#111",
  },
  {
    title: "This website",
    href: "/side-quests/building-this-website",
    stat: "Since 2015",
    blurb: "Hand-written HTML to Next.js, and how it got here.",
    ground: "#FF3366",
    ink: "#111",
  },
];

export type Plaque = {
  year: string;
  title: string;
  detail?: string;
  href: string;
};

/** Newest first. */
export const hallOfFame: Plaque[] = [
  {
    year: "2026",
    title: "Launched Ashby's first EMEA Talent Trends report",
    detail: "On stage at Ashby One London",
    href: "/side-quests/public-speaking",
  },
  {
    year: "2026",
    title: "Became Manager, Dedicated Customer Success (EMEA)",
    detail: "Ashby",
    href: "/work",
  },
  { year: "2024", title: "Joined Ashby", detail: "Customer Success Manager", href: "/work" },
  {
    year: "2021",
    title: "Led Taxi for Email's CS team through an acquisition",
    detail: "Bought by Bird (MessageBird)",
    href: "/work",
  },
  { year: "2019", title: "Ran 5k in 19:39 and 10k in 40:46", href: "/running" },
  {
    year: "2018",
    title: "Took on customer success, support and education",
    detail: "Taxi for Email",
    href: "/work",
  },
  {
    year: "2016",
    title: "Published my first post",
    detail: "Why is empathy important?",
    href: "/blog",
  },
  { year: "2015", title: "Put benhubbard.co.uk online", href: "/side-quests/building-this-website" },
  { year: "2014", title: "Ran a marathon", detail: "4:16:54", href: "/running" },
];

export type Offer = {
  title: string;
  body: string;
  cta: string;
  /** Pre-selects this topic on the contact form. */
  topic: string;
};

export const offers: Offer[] = [
  {
    title: "Customer success consulting",
    body: "Onboarding, renewals, and building a CS team that scales. The work I've done at Taxi for Email, Bird and Ashby, for your team.",
    cta: "Talk about CS",
    topic: "CX Consulting",
  },
  {
    title: "Small websites",
    body: "Well-made, fast sites for small businesses and side projects. Like this one.",
    cta: "Talk about a website",
    topic: "Website Project",
  },
];
