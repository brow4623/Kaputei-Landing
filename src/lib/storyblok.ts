// ============================================================================
// STORYBLOK CLIENT
// ============================================================================
// Fetch helpers for the Storyblok CDN. When STORYBLOK_DELIVERY_TOKEN is unset
// (e.g. fresh clone, CI without secrets), fetchers return null and the page
// falls back to the static content in `content/*.json` via lib/site-content.ts.
// ============================================================================

import { cache } from "react";
import type {
  PageStoryContent,
  SbStory,
  SiteConfigContent,
} from "./storyblok-types";

const SB_API = "https://api.storyblok.com/v2/cdn";

function token(): string | undefined {
  return process.env.STORYBLOK_DELIVERY_TOKEN;
}

function version(): "draft" | "published" {
  // Visual editor preview requests pass `_storyblok` in the URL; the page reads
  // that via `searchParams` and calls `getStory(slug, { draft: true })`.
  // The env var below lets you force draft mode locally without a query param.
  return process.env.STORYBLOK_USE_DRAFT === "true" ? "draft" : "published";
}

interface FetchOpts {
  draft?: boolean;
  /** Number of seconds to cache. 0 = no cache (use during editing). */
  revalidate?: number;
}

async function fetchStory<T>(
  slug: string,
  opts: FetchOpts = {},
): Promise<SbStory<T> | null> {
  const t = token();
  if (!t) return null;

  const params = new URLSearchParams({
    token: t,
    version: opts.draft ? "draft" : version(),
  });

  const url = `${SB_API}/stories/${slug}?${params.toString()}`;

  try {
    const res = await fetch(url, {
      next: {
        revalidate: opts.draft ? 0 : (opts.revalidate ?? 60),
        tags: [`storyblok:${slug}`],
      },
    });
    if (!res.ok) {
      console.warn(`[storyblok] ${slug} returned ${res.status}`);
      return null;
    }
    const json = (await res.json()) as { story: SbStory<T> };
    return json.story;
  } catch (err) {
    console.warn(`[storyblok] failed to fetch ${slug}:`, err);
    return null;
  }
}

/** Cached per-request so layout + page can both call it without duplicate fetch. */
export const getHomeStory = cache(async (opts: FetchOpts = {}) => {
  return fetchStory<PageStoryContent>("home", opts);
});

export const getSiteConfigStory = cache(async (opts: FetchOpts = {}) => {
  return fetchStory<SiteConfigContent>("site-config", opts);
});

/** True when Storyblok is configured. Used to decide fallback rendering. */
export function hasStoryblok(): boolean {
  return Boolean(token());
}
