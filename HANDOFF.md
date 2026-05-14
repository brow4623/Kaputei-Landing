# Kaputei Landing Page — Handoff Guide

This document explains how to maintain the Kaputei Farm Products landing page. All routine marketing content is separated from layout code in a single file.

---

## Content Config File

**All editable marketing content lives in one file:**

```
src/lib/content.ts
```

Open this file to update any of the items below. No component code changes are needed for routine updates.

---

## How to Update

### Hero Section

In `content.ts`, find the `hero` object:

- `headline` — main headline text
- `subheadline` — supporting text below the headline
- `badge` — small label above the headline (e.g. "Handcrafted in Kenya")
- `primaryCta.label` — primary button text (e.g. "Get Promotions")
- `secondaryCta.label` — secondary button text (e.g. "Shop the Flavor Hunt")
- `secondaryCta.href` — Shopify path for the shop button
- `images` — array of hero product images (src + alt text)
- `stats` — trust stats shown below the CTAs

### Promo Banner

Find `promoBanner`:

- `text` — the text shown in the top banner
- `visible` — set to `false` to hide the banner

### Featured Products

Find `featuredProducts` array. Each product has:

- `name` — product name
- `useCase` — short description
- `image` — product image URL
- `shopifyPath` — path on kaputeishop.com (e.g. `/products/choma-sauce`)
- `price` — display price string (e.g. "KSh 48")
- `badge` — optional badge like "Best Seller" or "Chef's Pick"

### Shopify Links

All Shopify links are built using `shopifyLink()` which automatically adds UTM parameters. To change a product link, update the `shopifyPath` in the relevant product entry.

To change the Shopify store domain, update `siteConfig.shopifyDomain`.

UTM defaults are in the `utmDefaults` object.

### WhatsApp Messages

Find `whatsappMessages`:

- `general` — default WhatsApp message
- `product(name)` — template for product-specific messages
- `bulk` — message for catering/bulk enquiries
- `flavorClub` — message for new Flavor Club members

To change the WhatsApp number, update `siteConfig.whatsappPhone`.

### FAQ Items

Find `faqItems` array. Each item has:

- `question` — the question text
- `answer` — the answer text

Add, remove, or reorder items as needed.

### Recipe / Use-Case Cards

Find `recipes` array. Each card has:

- `title` — recipe title
- `description` — short description
- `image` — image URL
- `relatedProduct` — which Kaputei product is used
- `shopifyPath` — link to that product on Shopify
- `filter` — category for filtering (Breakfast, Choma, Quick Meals, Snacks)

To add a new filter, also add it to the `recipeFilters` array.

### Find Your Flavor Tabs

Find `flavorCategories` array. Each tab has:

- `id` — unique identifier
- `label` — tab button text
- `description` — text shown when tab is active
- `shopifyCollectionPath` — link to the Shopify collection
- `whatsappMessage` — WhatsApp message for this category
- `products` — array of products shown in this tab

### Instagram Fallback Posts

Find `instagramFallbackPosts` array. These are shown when the Instagram API is unavailable. Each has:

- `imageUrl` — image to display
- `permalink` — link to open when clicked
- `caption` — caption text

### Brand Story

Find `brandStory`:

- `heading` — section heading
- `paragraphs` — array of paragraph strings
- `cta.label` — button text
- `cta.href` — Shopify path

### SEO

Find `seo`:

- `title` — page title (shown in browser tab and search results)
- `description` — meta description
- `canonical` — canonical URL
- `ogImage` — social sharing image path

### Social Links & Contact

Find `siteConfig`:

- `email` — contact email
- `phone` — phone number
- `whatsappPhone` — WhatsApp number (digits only, no +)
- `instagramUrl`, `tiktokUrl`, `facebookUrl` — social media links
- `privacyPolicyUrl` — link to privacy policy
- `promotionTermsUrl` — link to promotion terms

---

## Instagram API Setup

The Instagram feed uses the official Instagram Graph API.

### Environment Variables

```
INSTAGRAM_ACCESS_TOKEN=your_long_lived_access_token
INSTAGRAM_USER_ID=your_instagram_user_id
```

### How to Get Credentials

1. Create a Facebook Developer App at developers.facebook.com
2. Add the Instagram Basic Display API product
3. Generate a long-lived access token
4. Find your Instagram User ID from the API response

### Token Refresh

Long-lived tokens expire after 60 days. Refresh them before expiry:

```
GET https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token={token}
```

### Fallback

If the API fails or credentials are not set, the page automatically shows the fallback posts defined in `instagramFallbackPosts` in `content.ts`.

---

## Email Signup (Flavor Club)

### How It Works

1. User fills out the form on the landing page
2. Form data is sent to `/api/signup` (server-side)
3. The API validates inputs, checks consent, and rate-limits duplicates
4. Data is logged to the server console (ready for email provider integration)

### Integrating an Email Provider

Open `src/app/api/signup/route.ts`. Uncomment the integration block for your chosen provider (Mailchimp or Brevo are pre-written). Set these environment variables:

```
EMAIL_PROVIDER_API_KEY=your_api_key
EMAIL_LIST_ID=your_list_or_audience_id
```

### Checking Submissions

Until an email provider is connected, submissions are logged to the server console. Check your hosting platform's server logs (e.g. Vercel Functions logs).

### Data Captured

Each signup captures:
- First name, email
- WhatsApp number (optional)
- County/area (optional)
- Favourite category (optional)
- Consent given + consent version
- UTM source, medium, campaign
- Landing page URL
- Signup timestamp

---

## Analytics

### Supported Platforms

- **GA4** — add your measurement ID script to the page head
- **Meta Pixel** — add your pixel script to the page head
- **TikTok Pixel** — add your pixel script to the page head

### Environment Variables (for reference)

```
GA4_MEASUREMENT_ID=G-XXXXXXXXXX
META_PIXEL_ID=your_pixel_id
TIKTOK_PIXEL_ID=your_pixel_id
```

### Adding Analytics Scripts

Add the GA4/Meta/TikTok script tags to `src/app/layout.tsx` inside the `<head>` (via Next.js `<Script>` component).

### Events Tracked

| Event | When |
|---|---|
| `promo_signup_started` | User clicks "Join" button |
| `promo_signup_completed` | Signup succeeds |
| `promo_signup_failed` | Signup fails |
| `shop_now_clicked` | Any "Shop Now" click |
| `shopify_shop_all_clicked` | "View All" / "Shop All" click |
| `shopify_product_clicked` | Individual product click |
| `shopify_collection_clicked` | Collection link click |
| `flavor_category_clicked` | Flavor tab selected |
| `whatsapp_clicked` | Any WhatsApp CTA |
| `instagram_post_clicked` | Instagram post clicked |
| `product_card_clicked` | Featured product card clicked |
| `privacy_policy_clicked` | Privacy policy link clicked |
| `faq_opened` | FAQ accordion expanded |

---

## Required Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `INSTAGRAM_ACCESS_TOKEN` | For live Instagram feed | Instagram API auth |
| `INSTAGRAM_USER_ID` | For live Instagram feed | Instagram user |
| `EMAIL_PROVIDER_API_KEY` | For email signups | Mailchimp/Brevo/etc |
| `EMAIL_LIST_ID` | For email signups | Target list/audience |

Without Instagram credentials, the fallback grid is shown automatically.
Without email credentials, signups are logged to server console.

---

## Deployment

### Vercel (recommended)

1. Push code to GitHub
2. Connect the repo to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Manual

```bash
npm install
npm run build
npm start
```

### Rollback

On Vercel, use the Deployments tab to instantly rollback to any previous deployment.

For manual rollback, use `git revert` or `git checkout` to the previous commit, then rebuild.

---

## Project Structure

```
src/
  app/
    page.tsx              — Main landing page (assembles components)
    layout.tsx            — Root layout with SEO, fonts, global elements
    globals.css           — Tailwind theme + custom styles
    api/
      signup/route.ts     — Flavor Club signup endpoint
      instagram/route.ts  — Instagram feed proxy endpoint
  components/
    StickyNav.tsx         — Top navigation with anchor links
    Hero.tsx              — Hero section with CTAs
    WhyKaputei.tsx        — Trust signals section
    FlavorClub.tsx        — Email signup form
    FindYourFlavor.tsx    — Tabbed product discovery
    FeaturedProducts.tsx  — Featured product grid (server)
    FeaturedProductsClient.tsx — Product cards (client)
    BrandStory.tsx        — Brand narrative section
    Recipes.tsx           — Recipe/use-case cards
    Testimonials.tsx      — Customer reviews
    InstagramFeed.tsx     — Instagram feed (lazy-loaded)
    FAQ.tsx               — Accordion FAQ
    Footer.tsx            — Footer with links
    FloatingWhatsApp.tsx  — Floating WhatsApp button (desktop)
    StickyMobileCTA.tsx   — Sticky bottom bar (mobile)
    Icons.tsx             — SVG icon components
  lib/
    content.ts            — ALL editable marketing content
    analytics.ts          — Event tracking (GA4, Meta, TikTok)
    whatsapp.ts           — WhatsApp link helpers
```

---

## QA Checklist

### Mobile
- [ ] Hero displays correctly with headline, CTAs, and product image
- [ ] Sticky bottom CTA bar is visible with Get Offers, Shop Now, WhatsApp
- [ ] Flavor tabs are horizontally scrollable and tappable
- [ ] Form fields are easy to use and not blocked by sticky bar
- [ ] Floating WhatsApp is hidden on mobile (sticky bar has it)

### Forms
- [ ] Required fields (first name, email) validate correctly
- [ ] Consent checkbox is required and unchecked by default
- [ ] Success state shows after valid submission
- [ ] Error state shows for invalid input
- [ ] Duplicate submissions within 60 seconds are prevented
- [ ] UTM fields are captured from URL parameters

### Shopify
- [ ] "Shop Now" links open kaputeishop.com in new tab
- [ ] Product links point to correct Shopify product pages
- [ ] Collection links point to correct Shopify collections
- [ ] All Shopify links include utm_source, utm_medium, utm_campaign
- [ ] Outbound click events fire in analytics

### WhatsApp
- [ ] WhatsApp links open wa.me with correct phone number
- [ ] Prefilled messages are correct and URL-encoded
- [ ] Product-specific messages include the product name
- [ ] Bulk/catering message works from the Catering tab
- [ ] WhatsApp click tracking fires

### Instagram
- [ ] Feed section loads (or fallback grid shows)
- [ ] Feed is lazy-loaded (only fetches when scrolled into view)
- [ ] No API tokens are exposed in frontend JavaScript
- [ ] Fallback grid appears if API credentials are not set
- [ ] Instagram click tracking fires

### Performance
- [ ] Images use lazy loading for below-the-fold content
- [ ] Page loads quickly on mobile (no heavy JS bundles)
- [ ] Skeleton loaders show while Instagram loads
- [ ] No unnecessary large scripts

### SEO
- [ ] Page title matches seo.title in content.ts
- [ ] Meta description is present
- [ ] Open Graph tags are present (title, description, image)
- [ ] Canonical URL is set
- [ ] All images have alt text
- [ ] Headings are semantic (h1 in hero, h2 for sections, h3 for items)

### Handoff
- [ ] This HANDOFF.md file exists and is up to date
- [ ] All editable content is in src/lib/content.ts
- [ ] Team can update routine content without editing components
