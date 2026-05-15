"use client";

import { useState } from "react";
import { storyblokEditable } from "@storyblok/react";
import type { FaqBlok } from "@/lib/storyblok-types";
import { trackEvent } from "@/lib/analytics";

export default function FAQ({ blok }: { blok: FaqBlok }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    const next = openIndex === i ? null : i;
    setOpenIndex(next);
    if (next !== null) {
      trackEvent("faq_opened", { question: blok.items[i].question });
    }
  }

  return (
    <section {...storyblokEditable(blok)} id="faq" className="py-14 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            {blok.heading || "Frequently Asked Questions"}
          </h2>
        </div>

        <div className="space-y-3">
          {blok.items.map((item, i) => (
            <div
              {...storyblokEditable(item)}
              key={item._uid}
              className="border border-warm-dark/15 rounded-2xl overflow-hidden bg-white"
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-foreground text-sm sm:text-base pr-4">
                  {item.question}
                </span>
                <svg
                  className={`w-5 h-5 text-foreground/40 shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-4 animate-fade-in">
                  <p className="text-sm text-foreground/60 leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
