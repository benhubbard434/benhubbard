/**
 * The home page is the museum's lobby: a map of the rooms and a hall of fame.
 * Every fact here is taken from elsewhere on the site, so when one changes
 * there, change it here too.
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
    blurb: "Every job I've had in customer success, from PAYMILL to Ashby.",
    ground: "#473bce",
    ink: "#fff",
  },
  {
    title: "Running",
    href: "/running",
    stat: "19:39",
    blurb: "My 5k PB, plus my Strava stats and every parkrun I've done.",
    ground: "#04F06A",
    ink: "#111",
  },
  {
    title: "Speaking",
    href: "/side-quests/public-speaking",
    stat: "Ashby One",
    blurb: "Presenting Ashby's first EMEA Talent Trends report in London.",
    ground: "#FFD400",
    ink: "#111",
  },
  {
    title: "Mentoring",
    href: "/side-quests/cs-mentoring",
    stat: "Tangent",
    blurb: "Mentoring people from low-income backgrounds who want to get into tech.",
    ground: "#00D9E0",
    ink: "#111",
  },
  {
    title: "Travel",
    href: "/side-quests/travel",
    stat: `${countries} countries`,
    blurb: "A map of everywhere I've been, with photos.",
    ground: "#FF4FD8",
    ink: "#111",
  },
  {
    title: "Music",
    href: "/music",
    stat: "Ten a month",
    blurb: "Ten songs I've had on repeat. Updated most months.",
    ground: "#C8FF00",
    ink: "#111",
  },
  {
    title: "Writing",
    href: "/blog",
    stat: "Since 2016",
    blurb: "Mostly customer success. One post about Yorkshire puddings.",
    ground: "#FF6B00",
    ink: "#111",
  },
  {
    title: "This website",
    href: "/side-quests/building-this-website",
    stat: "Since 2015",
    blurb: "From hand-written HTML to what you're looking at now.",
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
    title: "Took the Talent Trends talk to TRC",
    detail: "The Recruitment Conference",
    href: "/side-quests/public-speaking",
  },
  {
    year: "2026",
    title: "Launched Ashby's first EMEA Talent Trends report",
    detail: "On stage at Ashby One London",
    href: "/side-quests/public-speaking",
  },
  {
    year: "2026",
    title: "Promoted to Manager, Dedicated Customer Success (EMEA)",
    detail: "Ashby",
    href: "/work",
  },
  {
    year: "2025",
    title: "Ran 74km of the Isle of Wight Ultra",
    detail: "Signed up for 100km",
    href: "/running",
  },
  { year: "2024", title: "Joined Ashby", detail: "Customer Success Manager", href: "/work" },
  {
    year: "2021",
    title: "Led Taxi for Email's CS team through an acquisition",
    detail: "Bought by Bird (MessageBird)",
    href: "/work",
  },
  // Newest first: the 10k was August 2019, the 5k July (see app/running/PersonalBests.tsx).
  { year: "2019", title: "Ran a PB, 10k in 40:46", href: "/running" },
  { year: "2019", title: "Ran a PB, 5k in 19:39", href: "/running" },
  {
    year: "2019",
    title: "Finished my first half ironman",
    detail: "Swim, bike and run in the Cotswolds",
    href: "/running",
  },
  {
    year: "2018",
    title: "Started managing CS, support and education",
    detail: "Taxi for Email",
    href: "/work",
  },
  {
    year: "2016",
    title: "Published my first post",
    detail: "Why is empathy important?",
    href: "/blog",
  },
  { year: "2015", title: "Launched benhubbard.co.uk", href: "/side-quests/building-this-website" },
  { year: "2014", title: "Ran my first and fastest marathon", detail: "4:16:54", href: "/running" },
];
