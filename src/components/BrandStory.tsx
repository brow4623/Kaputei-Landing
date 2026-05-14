import { brandStory, shopifyLink } from "@/lib/content";

export default function BrandStory() {
  return (
    <section className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-5">
            {brandStory.heading}
          </h2>
          {brandStory.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-foreground/60 text-base leading-relaxed mb-4"
            >
              {p}
            </p>
          ))}
          <a
            href={shopifyLink("/collections/all", "brand_story_cta")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-7 py-3 rounded-full hover:bg-brand-dark transition-colors text-sm mt-4"
          >
            {brandStory.cta.label}
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
