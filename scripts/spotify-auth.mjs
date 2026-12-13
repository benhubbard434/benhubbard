/**
 * Gets a fresh Spotify refresh token for the site. Run with:
 *
 *   npm run spotify:auth
 *
 * Since July 2026 Spotify expires refresh tokens after six months, after which
 * /music and the home page's "On repeat" line quietly drop out (the token
 * endpoint answers invalid_grant, "Refresh token revoked"). Rerun this then.
 *
 * It opens Spotify's consent page in your browser, catches the redirect on
 * http://127.0.0.1:8888/callback (add that exact address under Redirect URIs
 * in the app's settings on developer.spotify.com first), swaps the code for a
 * refresh token, checks the token can read the playlist, writes it into
 * .env.local and copies it to the clipboard for Netlify. The token itself is
 * never printed.
 */

import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import http from "node:http";

const ENV_FILE = ".env.local";
const PORT = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const PLAYLIST_ID = "1V4K1ZZ4SKAJdLvrh7O7lS"; // as in lib/spotify.ts
const SCOPES = "playlist-read-private playlist-read-collaborative";
const TIMEOUT_MS = 5 * 60 * 1000;

function readEnv() {
  const env = {};
  for (const line of fs.readFileSync(ENV_FILE, "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return env;
}

function writeToken(token) {
  const text = fs.readFileSync(ENV_FILE, "utf8");
  const line = `SPOTIFY_REFRESH_TOKEN=${token}`;
  const next = /^SPOTIFY_REFRESH_TOKEN=.*$/m.test(text)
    ? text.replace(/^SPOTIFY_REFRESH_TOKEN=.*$/m, line)
    : `${text.replace(/\n?$/, "\n")}${line}\n`;
  fs.writeFileSync(ENV_FILE, next);
}

function copyToClipboard(text) {
  return new Promise((resolve) => {
    const child = execFile("pbcopy", (err) => resolve(!err));
    child.stdin.end(text);
  });
}

function fail(message) {
  console.error(`\n✗ ${message}`);
  process.exit(1);
}

const { SPOTIFY_CLIENT_ID: clientId, SPOTIFY_CLIENT_SECRET: clientSecret } = readEnv();
if (!clientId || !clientSecret) fail(`SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET must be set in ${ENV_FILE}.`);

const state = randomBytes(16).toString("hex");
const authorizeUrl =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    scope: SCOPES,
    redirect_uri: REDIRECT_URI,
    state,
    show_dialog: "true",
  });

async function exchange(code) {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI }),
  });
  const data = await res.json();
  if (!res.ok || !data.refresh_token) {
    throw new Error(`Spotify refused the code: ${data.error ?? res.status} ${data.error_description ?? ""}`);
  }
  return data;
}

async function checkPlaylist(accessToken) {
  const res = await fetch(
    `https://api.spotify.com/v1/playlists/${PLAYLIST_ID}/items?market=GB&limit=1&fields=total`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  if (!res.ok) throw new Error(`The new token can't read the playlist: HTTP ${res.status}`);
  return (await res.json()).total;
}

const page = (title, body) =>
  `<!doctype html><meta charset="utf-8"><title>${title}</title>` +
  `<body style="font:18px system-ui;max-width:32rem;margin:4rem auto;padding:0 1rem">` +
  `<h1>${title}</h1><p>${body}</p></body>`;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT_URI);
  if (url.pathname !== "/callback") {
    res.writeHead(404).end();
    return;
  }

  const finish = (ok, title, body) => {
    res.writeHead(ok ? 200 : 400, { "Content-Type": "text/html; charset=utf-8" });
    res.end(page(title, body));
    server.close();
  };

  if (url.searchParams.get("state") !== state) {
    finish(false, "Something's off", "The reply didn't match this run. Start the script again.");
    return fail("State mismatch: ignored a reply that didn't come from this run.");
  }
  const error = url.searchParams.get("error");
  if (error) {
    finish(false, "Not connected", `Spotify said: ${error}. You can close this tab.`);
    return fail(`Spotify said: ${error}`);
  }

  try {
    const tokens = await exchange(url.searchParams.get("code"));
    const total = await checkPlaylist(tokens.access_token);
    writeToken(tokens.refresh_token);
    const copied = await copyToClipboard(tokens.refresh_token);
    finish(true, "All set ✅", "Spotify is connected again. You can close this tab and go back to the terminal.");

    console.log(`\n✓ Signed in. The new token can read the playlist (${total} tracks).`);
    console.log(`✓ Saved to ${ENV_FILE}.`);
    console.log(
      copied
        ? "✓ Copied to your clipboard. Paste it into Netlify as SPOTIFY_REFRESH_TOKEN, then redeploy:"
        : `Copy SPOTIFY_REFRESH_TOKEN from ${ENV_FILE} into Netlify, then redeploy:`
    );
    console.log("  Netlify → your site → Site configuration → Environment variables\n");
    process.exit(0);
  } catch (err) {
    finish(false, "Not connected", "Something went wrong. Check the terminal.");
    fail(err.message);
  }
});

server.on("error", (err) =>
  fail(err.code === "EADDRINUSE" ? `Port ${PORT} is busy. Close whatever is using it and try again.` : err.message)
);

server.listen(PORT, "127.0.0.1", () => {
  console.log("Opening Spotify in your browser. Sign in and click Agree.");
  console.log(`If nothing opens, visit:\n${authorizeUrl}\n`);
  execFile("open", [authorizeUrl]);
  setTimeout(() => fail("Timed out after 5 minutes. Run it again when you're ready."), TIMEOUT_MS).unref();
});
