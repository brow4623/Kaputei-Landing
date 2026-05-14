import { NextResponse } from "next/server";

interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  permalink: string;
  timestamp: string;
  mediaType: string;
}

let cachedData: { posts: InstagramPost[]; fetchedAt: number } | null = null;
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes

export async function GET() {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;

  if (!accessToken || !userId) {
    return NextResponse.json(
      { posts: [], fallback: true },
      { status: 200 },
    );
  }

  if (cachedData && Date.now() - cachedData.fetchedAt < CACHE_TTL) {
    return NextResponse.json({
      posts: cachedData.posts,
      fallback: false,
    });
  }

  try {
    const fields = "id,caption,media_url,permalink,timestamp,media_type,thumbnail_url";
    const url = `https://graph.instagram.com/${userId}/media?fields=${fields}&limit=6&access_token=${accessToken}`;

    const res = await fetch(url, { next: { revalidate: 900 } });

    if (!res.ok) {
      console.error("[Instagram API] Error:", res.status, await res.text());
      return NextResponse.json(
        { posts: [], fallback: true },
        { status: 200 },
      );
    }

    const json = await res.json();

    const posts: InstagramPost[] = (json.data ?? []).map(
      (item: {
        id: string;
        caption?: string;
        media_url?: string;
        thumbnail_url?: string;
        permalink: string;
        timestamp: string;
        media_type: string;
      }) => ({
        id: item.id,
        imageUrl: item.media_type === "VIDEO" ? item.thumbnail_url : item.media_url,
        caption: (item.caption ?? "").slice(0, 120),
        permalink: item.permalink,
        timestamp: item.timestamp,
        mediaType: item.media_type,
      }),
    );

    cachedData = { posts, fetchedAt: Date.now() };

    return NextResponse.json({ posts, fallback: false });
  } catch (err) {
    console.error("[Instagram API] Fetch error:", err);
    return NextResponse.json(
      { posts: [], fallback: true },
      { status: 200 },
    );
  }
}
