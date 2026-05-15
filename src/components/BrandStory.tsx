import { storyblokEditable } from "@storyblok/react/rsc";
import type { BrandStoryBlok } from "@/lib/storyblok-types";
import { shopifyLink } from "@/lib/site-content";

interface Props {
  blok: BrandStoryBlok;
  shopifyDomain: string;
}

export default function BrandStory({ blok, shopifyDomain }: Props) {
  return (
    <section {...storyblokEditable(blok)} className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-5">
            {blok.heading}
          </h2>
          {blok.paragraphs.map((p) => (
            <p
              {...storyblokEditable(p)}
              key={p._uid}
              className="text-foreground/60 text-base leading-relaxed mb-4"
            >
              {p.text}
            </p>
          ))}
          <a
            href={shopifyLink(shopifyDomain, blok.cta_href || "/collections/all", "brand_story_cta")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-7 py-3 rounded-full hover:bg-brand-dark transition-colors text-sm mt-4"
          >
            {blok.cta_label}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
