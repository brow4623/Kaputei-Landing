import { hero, shopifyLink } from "@/lib/content";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { whatsappMessages } from "@/lib/content";
import SafeImage from "./SafeImage";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand to-brand-light" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-white max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-5">
              <span className="w-2 h-2 bg-gold-light rounded-full animate-pulse" />
              {hero.badge}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight mb-4">
              {hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-white/80 leading-relaxed mb-8">
              {hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={hero.primaryCta.anchor}
                className="inline-flex items-center justify-center gap-2 bg-gold-light text-white font-semibold px-7 py-3.5 rounded-full hover:bg-gold transition-all duration-300 shadow-lg hover:shadow-xl text-base"
              >
                {hero.primaryCta.label}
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
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </a>
              <a
                href={shopifyLink(hero.secondaryCta.href, "hero_shop_cta")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-brand-dark font-semibold px-7 py-3.5 rounded-full hover:bg-warm transition-all duration-300 shadow-lg text-base"
              >
                {hero.secondaryCta.label}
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

            <div className="mt-5">
              <a
                href={createWhatsAppLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19.05 4.91A9.82 9.82 0 0012.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91a9.86 9.86 0 00-2.91-7.01z" />
                </svg>
                Order on WhatsApp
              </a>
            </div>

            {hero.stats.length > 0 && (
              <div className="flex items-center gap-6 mt-8 pt-6 border-t border-white/15">
                {hero.stats.map((stat, i) => (
                  <div key={stat.label} className="flex items-center gap-6">
                    {i > 0 && <div className="w-px h-10 bg-white/20 -ml-6" />}
                    <div className="text-center">
                      <div className="text-xl sm:text-2xl font-bold">
                        {stat.value}
                      </div>
                      <div className="text-[10px] text-white/60 uppercase tracking-wider">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="hidden lg:block relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <SafeImage
                    src={hero.images[0].src}
                    alt={hero.images[0].alt}
                    className="w-full h-56 object-cover"
                    loading="eager"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <SafeImage
                    src={hero.images[1].src}
                    alt={hero.images[1].alt}
                    className="w-full h-40 object-cover"
                    loading="eager"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <SafeImage
                    src={hero.images[2].src}
                    alt={hero.images[2].alt}
                    className="w-full h-40 object-cover"
                    loading="eager"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <SafeImage
                    src={hero.images[3].src}
                    alt={hero.images[3].alt}
                    className="w-full h-56 object-cover"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile hero image — single product shot */}
        <div className="lg:hidden mt-8 rounded-2xl overflow-hidden shadow-2xl">
          <SafeImage
            src={hero.images[0].src}
            alt={hero.images[0].alt}
            className="w-full h-48 sm:h-64 object-cover"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
