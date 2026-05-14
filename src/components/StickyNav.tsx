"use client";

import { useState } from "react";
import { navAnchors, siteConfig, promoBanner } from "@/lib/content";
import SafeImage from "./SafeImage";

export default function StickyNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {promoBanner.visible && (
        <div className="bg-brand text-white text-center text-sm py-2 px-4 font-medium tracking-wide">
          {promoBanner.text}
        </div>
      )}

      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-warm-dark/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="sm:hidden p-2 -ml-2 text-foreground"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

            <a href="#" className="flex items-center gap-2">
              <SafeImage
                src={siteConfig.logoUrl}
                alt={siteConfig.name}
                className="h-9 sm:h-12 w-auto"
              />
              <div className="hidden sm:block">
                <div className="text-lg font-bold text-brand-dark tracking-tight leading-tight">
                  KAPUTEI
                </div>
                <div className="text-[10px] tracking-[0.2em] text-brand/70 uppercase">
                  Farm Products
                </div>
              </div>
            </a>

            <nav className="hidden sm:flex items-center gap-6">
              {navAnchors.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-foreground/80 hover:text-brand transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="#flavor-club"
              className="hidden sm:inline-flex items-center gap-2 bg-brand text-white font-semibold px-5 py-2 rounded-full hover:bg-brand-dark transition-colors text-sm"
            >
              Email Updates
            </a>

            <div className="sm:hidden" />
          </div>
        </div>

        {mobileOpen && (
          <div className="sm:hidden border-t border-warm-dark/20 bg-background animate-fade-in">
            <nav className="px-4 py-3 flex flex-col gap-1">
              {navAnchors.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium py-2.5 text-foreground/80 hover:text-brand"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
