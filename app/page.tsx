import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLatestRun } from "@/lib/strava";
import { getPlaylist, type SpotifyTrack } from "@/lib/spotify";
import { hallOfFame, rooms } from "@/lib/lobby";
import { jsonLd, pageMetadata, personJsonLd, SITE_DESCRIPTION } from "@/lib/seo";

/**
 * Prerendered and regenerated every three hours, in step with /running.
 * `force-static` for the same reason as /music: the Strava and Spotify token
 * requests are POSTs, which would otherwise flip the page to dynamic
 * rendering and hit both APIs on every visit.
 */
export const dynamic = "force-static";
export const revalidate = 10800;

export const metadata: Metadata = pageMetadata({
  title: "Home",
  absoluteTitle: "Ben Hubbard — Customer Success, running and tinkering",
  description: SITE_DESCRIPTION,
  path: "/",
});

const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "Europe/London",
  });

function latestAdded(tracks: SpotifyTrack[]): SpotifyTrack | null {
  return tracks.reduce<SpotifyTrack | null>(
    (best, t) => (!best || (t.addedAt ?? "") > (best.addedAt ?? "") ? t : best),
    null
  );
}

export default async function Home() {
  const [run, playlist] = await Promise.all([getLatestRun(), getPlaylist()]);
  const track = playlist ? latestAdded(playlist.tracks) : null;

  return (
    <main data-full-bleed className="flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(personJsonLd) }} />
      {/* ── Entrance ─────────────────────────────────────────────────── */}
      <section className="relative h-svh min-h-[520px] w-full overflow-hidden bg-gray-200">
        <Image
          src="/images/hero.jpg"
          alt="Ben Hubbard, laughing at a table outdoors with friends"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0) 70%)" }}
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-32 sm:px-10 sm:pb-36">
          <div className="mx-auto max-w-6xl text-white">
            <h1 className="font-display text-display">Ben Hubbard</h1>
            <p className="font-subhead mt-3 max-w-2xl text-h3 text-white/90">
              Hi, I&apos;m Ben 👋 Customer Success at Ashby by day, parkrun regular by weekend, and tinkering at night. Here&apos;s my corner of the internet.
            </p>
          </div>
        </div>
        {/* Scroll hint: a small, faint arrow in the corner beside the floating
            nav, which is 75vw wide from sm up. Hidden on phones, where the
            nav spans the width. */}
        <a
          href="#look-around"
          aria-label="Scroll down"
          className="absolute right-8 bottom-9 hidden text-white/50 transition-colors hover:text-white sm:block"
        >
          <svg
            className="scroll-hint"
            width="20"
            height="28"
            viewBox="0 0 20 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M10 2v23M3 18l7 7 7-7" />
          </svg>
        </a>
      </section>

      {/* ── Now ──────────────────────────────────────────────────────── */}
      {(run || track) && (
        <section aria-label="Right now" className="border-b border-black/10 bg-[#f5f5f0]">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-sm sm:flex-row sm:items-center sm:gap-8 sm:px-10">
            <span className="flex items-center gap-2 font-medium uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-spring-green)] opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#03b84f]" />
              </span>
              Now
            </span>
            {run && (
              <a href={run.url} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-black">
                🏃 Last ran <strong className="font-medium text-black">{run.distanceKm} km</strong> on {shortDate(run.date)}
              </a>
            )}
            {track && (
              <a href={track.url} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-black">
                🎵 On repeat: <strong className="font-medium text-black">{track.name}</strong> by {track.artists}
              </a>
            )}
          </div>
        </section>
      )}

      {/* ── Have a look around ────────────────────────────────────────────────── */}
      <section id="look-around" className="px-5 pt-20 pb-16 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-h1">Have a look around</h2>
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {rooms.map((room, i) => (
              <li key={room.href}>
                <Link
                  href={room.href}
                  className="flick-trigger group flex h-full min-h-44 sm:min-h-56 flex-col justify-between rounded-2xl p-5 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black"
                  style={{ background: room.ground, color: room.ink }}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider opacity-70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden className="flick text-2xl leading-none">👉</span>
                  </div>
                  <div>
                    <p className="font-display text-h3 uppercase">{room.title}</p>
                    <p className="font-subhead mt-1 text-h4">{room.stat}</p>
                    <p className="mt-2 text-sm leading-snug opacity-80">{room.blurb}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Hall of fame ─────────────────────────────────────────────── */}
      <section className="pt-8 pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <h2 className="font-display text-h1">Hall of fame</h2>
        </div>
        {/* Two copies of the list slide left together and loop seamlessly. The
            second is hidden from screen readers and the keyboard. Hovering or
            focusing pauses it; reduced motion turns it back into a plain
            scrolling strip. See .fame-strip in globals.css. */}
        <div className="fame-strip mt-10 pb-4">
          <div className="fame-track">
            {[false, true].map((copy) => (
              <ol
                key={String(copy)}
                className="flex"
                aria-hidden={copy || undefined}
                inert={copy || undefined}
                data-fame-copy={copy || undefined}
              >
                {hallOfFame.map((plaque) => (
                  <li key={plaque.title} className="w-64 shrink-0 pr-3">
                    <Link
                      href={plaque.href}
                      className="flex h-full flex-col rounded-2xl border border-black/10 bg-[#f5f5f0] p-5 transition-colors hover:border-black/40"
                    >
                      <span className="font-display text-h2 text-[var(--color-tomato-jam)]">{plaque.year}</span>
                      <span className="mt-3 font-medium leading-snug">{plaque.title}</span>
                      {plaque.detail && <span className="mt-1 text-sm text-gray-600">{plaque.detail}</span>}
                    </Link>
                  </li>
                ))}
              </ol>
            ))}
          </div>
        </div>
      </section>

      {/* ── Say hello ───────────────────────────────────────────────── */}
      <section className="bg-[var(--color-onyx)] px-5 pt-20 pb-36 text-white sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-h1">Say hello</h2>
          <p className="font-subhead mt-2 max-w-2xl text-h3 text-white/80">
            Get in touch with me about speaking opportunities, collaborations, AI consultancy or
            generally working together.
          </p>
          <Link
            href="/contact"
            className="flick-trigger mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--color-spring-green)] px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-85"
          >
            Get in touch <span aria-hidden className="flick">👉</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
