import landingJson from "../../../content/landing.json";

export type LandingContent = typeof landingJson;
export type RangeCategory = LandingContent["range"]["categories"][number];
export type SourcingRegion = LandingContent["sourcing"]["regions"][number];
export type RecipeItem = LandingContent["recipes"]["items"][number];
export type FaqItem = LandingContent["faq"]["items"][number];
