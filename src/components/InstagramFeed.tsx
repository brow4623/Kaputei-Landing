"use client";

import { useEffect, useState } from "react";
import { storyblokEditable } from "@storyblok/react";
import type { InstagramFeedBlok } from "@/lib/storyblok-types";
import { trackEvent } from "@/lib/analytics";
import SafeImage from "./SafeImage";

interface InstaPost {
  imageUrl: string;
  caption: string;
  permalink: string;
}

interface Props {
  blok: InstagramFeedBlok;
  instagramHandle: string;
  instagramUrl: string;
}

export default function InstagramFeed({
  blok,
  instagramHandle,
  instagramUrl,
}: Props) {
  const fallback: InstaPost[] = (blok.fallback_posts ?? []).map((p) => ({
    imageUrl: p.image.filename,
    caption: p.caption,
    permalink: p.permalink,
  }));

  const [posts, setPosts] = useState<InstaPost[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchPosts() {
      try {
        const res = await fetch("/api/instagram");
        const json = await res.json();

        if (!cancelled) {
          if (json.fallback || !json.posts?.length) {
            setPosts(fallback);
          } else {
            setPosts(json.posts);
          }
          setLoaded(true);
        }
      } catch {
        if (!cancelled) {
          setPosts(fallback);
          setLoaded(true);
        }
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchPosts();
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    const el = document.getElementById("instagram");
    if (el) observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section {...storyblokEditable(blok)} id="instagram" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {blok.heading || "Follow Us on Instagram"}
          </h2>
          <p className="text-foreground/60 text-base">@{instagramHandle}</p>
        </div>

        {!loaded ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="aspect-square rounded-xl bg-warm animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {posts.slice(0, 6).map((post, i) => (
              <a
                key={i}
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("instagram_post_clicked", { index: i })}
                className="group relative aspect-square rounded-xl overflow-hidden bg-warm"
              >
                <SafeImage
                  src={post.imageUrl}
                  alt={post.caption || "Kaputei on Instagram"}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        )}

        <div className="text-center mt-6">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand font-semibold hover:text-brand-dark transition-colors text-sm"
          >
            Follow @{instagramHandle} on Instagram
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
