import type { NextConfig } from "next";

// Sent with every page. Stops other sites showing this one inside a frame
// (clickjacking), shares only the domain with sites people click through to,
// and switches off browser features the site never uses.
const siteHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

// The secret santa is private: keep it out of search engines and caches, and
// don't tell other sites where a visitor came from.
const privateHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "Cache-Control", value: "no-store" },
];

const nextConfig: NextConfig = {
  // Don't advertise what the site runs on.
  poweredByHeader: false,
  async headers() {
    // Later entries win where they set the same header, so the secret santa's
    // stricter Referrer-Policy overrides the site-wide one.
    return [
      { source: "/:path*", headers: siteHeaders },
      { source: "/secret-santa", headers: privateHeaders },
      { source: "/secret-santa/:path*", headers: privateHeaders },
      { source: "/api/secret-santa/:path*", headers: privateHeaders },
    ];
  },
  experimental: {
    // Netlify restores .next/cache between deploys, and Turbopack's cache has
    // shipped a stale globals.css from it (new markup, old styles). Build
    // from scratch every time instead.
    turbopackFileSystemCacheForBuild: false,
    // The dev server does the same: edits to globals.css keep failing to
    // reach the page until .next is cleared. Slower cold starts, but current.
    turbopackFileSystemCacheForDev: false,
  },
  images: {
    remotePatterns: [
      // Spotify album art / playlist covers
      { protocol: "https", hostname: "i.scdn.co" },
      { protocol: "https", hostname: "mosaic.scdn.co" },
      { protocol: "https", hostname: "*.spotifycdn.com" },
      { protocol: "https", hostname: "image-cdn-fa.spotifycdn.com" },
      // YouTube thumbnails (the poster for embedded videos)
      { protocol: "https", hostname: "i.ytimg.com" },
      // Supabase storage (if you upload images there)
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
