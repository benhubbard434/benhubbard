import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { CONTACT_LIMITS, CONTACT_TOPICS, EMAIL_PATTERN, escapeHtml } from "@/lib/contact";
import { sameOrigin } from "@/lib/same-origin";

/** A trimmed string no longer than `max`, or "" for anything that isn't one. */
const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
  // Only this site's own pages may post here.
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // The hidden "website" field was filled in, so this is a bot. Pretend it
  // worked, and save and send nothing.
  if (body.website) return NextResponse.json({ ok: true, emailed: true });

  const name = text(body.name, CONTACT_LIMITS.name);
  const email = text(body.email, CONTACT_LIMITS.email);
  const message = text(body.message, CONTACT_LIMITS.message);
  const topic = CONTACT_TOPICS.find((t) => t === body.topic);

  if (!name || !email || !topic || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { error: dbError } = await supabase.from("contact_submissions").insert({
    name,
    email,
    topic,
    message,
  });

  if (dbError) {
    console.error("Supabase insert error:", dbError);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY!);
  // The SDK reports failures on the result rather than throwing, so an
  // unchecked call reports success however the send actually went.
  // Everything the sender typed is escaped, so it can only ever show up as
  // text in the email, never as links, buttons or images.
  const { error: mailError } = await resend.emails.send({
    from: "Ben Hubbard <hello@email.benhubbard.co.uk>",
    to: process.env.CONTACT_EMAIL!,
    replyTo: email,
    subject: `New contact: ${topic} from ${name.replace(/[\r\n]+/g, " ")}`,
    html: `
      <h2>New contact form submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
    `,
  });

  // The message is already saved, so the sender is told it arrived either
  // way — but the failure needs to reach the logs rather than vanish.
  if (mailError) {
    console.error("Resend send error:", mailError);
    return NextResponse.json({ ok: true, emailed: false });
  }

  return NextResponse.json({ ok: true, emailed: true });
}
