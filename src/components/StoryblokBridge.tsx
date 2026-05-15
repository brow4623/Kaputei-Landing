"use client";

// ============================================================================
// STORYBLOK VISUAL EDITOR BRIDGE
// ============================================================================
// Loaded only when ?_storyblok query param is present (the visual editor adds
// it). Listens for save events from the editor iframe and refreshes the
// route's server components so the preview updates without a full reload.
// ============================================================================

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { loadStoryblokBridge } from "@storyblok/react";

interface Props {
  publicToken: string;
}

export default function StoryblokBridge({ publicToken }: Props) {
  const router = useRouter();

  useEffect(() => {
    let disposed = false;

    loadStoryblokBridge().then(() => {
      if (disposed) return;
      const w = window as unknown as {
        StoryblokBridge?: new (cfg: { accessToken?: string }) => {
          on: (events: string[], cb: () => void) => void;
        };
      };
      const Ctor = w.StoryblokBridge;
      if (!Ctor) return;
      const sb = new Ctor({ accessToken: publicToken });
      sb.on(["input", "published", "change"], () => router.refresh());
    });

    return () => {
      disposed = true;
    };
  }, [router, publicToken]);

  return null;
}
