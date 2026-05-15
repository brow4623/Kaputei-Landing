// ============================================================================
// STORYBLOK WEBHOOK — instant cache revalidation
// ============================================================================
// Storyblok sends a POST here when a story is published. We bust the Next.js
// cache so the updated content goes live within seconds instead of waiting
// for the 60-second revalidate window.
//
// Setup: In Storyblok → Settings → Webhooks → + New
//   URL:    https://your-domain.com/api/storyblok-webhook
//   Event:  Story published, Story unpublished, Story deleted
//   Secret: match STORYBLOK_WEBHOOK_SECRET in your env
// ============================================================================

import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = process.env.STORYBLOK_WEBHOOK_SECRET;

  // If no secret is configured, accept all requests (dev convenience).
  // In production, always set the secret.
  if (secret) {
    const providedSecret = request.headers.get("webhook-secret");
    if (providedSecret !== secret) {
      return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
    }
  }

  try {
    const body = await request.json().catch(() => ({}));
    const slug: string = body?.full_slug ?? body?.slug ?? "";

    // Revalidate the specific story if we can identify it
    if (slug) {
      revalidateTag(`storyblok:${slug}`, { expire: 0 });
    }

    // Always revalidate the two main stories
    revalidateTag("storyblok:home", { expire: 0 });
    revalidateTag("storyblok:site-config", { expire: 0 });

    return NextResponse.json({
      revalidated: true,
      slug: slug || "(all)",
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[storyblok-webhook] revalidation failed:", err);
    return NextResponse.json(
      { error: "Revalidation failed" },
      { status: 500 },
    );
  }
}
