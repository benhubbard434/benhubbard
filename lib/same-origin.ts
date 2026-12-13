import type { NextRequest } from "next/server";

/**
 * Refuses form posts that another website tricked a browser into sending:
 * the page that sent the request has to be this site.
 */
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  let host: string;
  try {
    host = new URL(origin).host;
  } catch {
    return false;
  }
  // Behind Netlify the original host can arrive in either header, and URL is
  // the site's own address.
  const ours = [req.headers.get("host"), req.headers.get("x-forwarded-host")];
  if (process.env.URL) ours.push(new URL(process.env.URL).host);
  return ours.includes(host);
}
