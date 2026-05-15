# Kaputei Mockup

Next.js ecommerce mockup for Kaputei Farm Products, a Kenyan CPG brand focused on sauces, condiments, honey, pantry products, bundles, and wholesale/hospitality sales.

## Project Links

- Live site: [https://kaputei-mockup.vercel.app](https://kaputei-mockup.vercel.app)
- Local dev: [http://localhost:3000](http://localhost:3000)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The homepage is `src/app/page.tsx`. Components live in `src/components/`. All content comes from `src/lib/site-content.ts`, which fetches from Storyblok when configured and falls back to `content/*.json` otherwise.

## Content management — Storyblok

The site is driven by [Storyblok](https://www.storyblok.com/), a visual-editing CMS. The client edits the live page directly at `https://app.storyblok.com`. See `CLIENT_GUIDE.md` for the end-user how-to.

### One-time setup (developer)

1. **Create a Storyblok account + space** at storyblok.com.
2. **Get tokens** from the new space:
   - **Preview token** (Settings → Access Tokens): for the site to read content
   - **Personal Access Token** ([Account → Access Tokens](https://app.storyblok.com/#/me/account?tab=token)): only for the seed script
   - **Space ID** (Settings → Space): numeric, ~7 digits
3. **Add to `.env.local`** (see `.env.example`):
   ```
   STORYBLOK_DELIVERY_TOKEN=preview_xxx
   NEXT_PUBLIC_STORYBLOK_TOKEN=preview_xxx
   STORYBLOK_OAUTH_TOKEN=oauth_xxx
   STORYBLOK_SPACE_ID=1234567
   ```
4. **Seed the space** with our component schemas + initial content:
   ```bash
   npm run seed:storyblok:dry   # preview what will happen
   npm run seed:storyblok       # actually run it
   ```
5. **Set the preview URL** in Storyblok: Settings → Visual Editor → set the preview URL to `https://kaputei-mockup.vercel.app/?_storyblok` (or your local dev URL for testing).
6. **Add the same env vars to Vercel** for the production deployment.

### How the editor flow works

- Client opens `app.storyblok.com` → Content → **Home** or **Site Config**.
- The visual editor loads the deployed site inside an iframe and the bridge auto-refreshes the React Server Components on each change.
- Saving "publishes" the story; the CDN updates within a few seconds and Next.js re-fetches on the next request (revalidate every 60s, or set up a webhook for instant invalidation).

### Fallback mode

If `STORYBLOK_DELIVERY_TOKEN` is not set, the site renders content from the JSON files under `content/`. This keeps the site working in fresh checkouts, CI builds without secrets, and as a safety net if the Storyblok CDN is unreachable.

## Project Structure

```
src/
  app/
    page.tsx                — fetches story, renders <BlockRenderer>
    layout.tsx              — fetches site-config for chrome metadata
    api/                    — signup + instagram routes (unchanged)
  components/
    BlockRenderer.tsx       — maps blok.component → React component
    Hero.tsx, FAQ.tsx, …    — section components; each takes `blok` as a prop
    StoryblokBridge.tsx     — client-side bridge for live preview
  lib/
    site-content.ts         — async getter w/ Storyblok primary, JSON fallback
    storyblok.ts            — CDN fetch helpers
    storyblok-types.ts      — typed blok / story shapes
    whatsapp.ts, analytics.ts
content/                    — fallback JSON (also seeded into Storyblok by the script)
storyblok/components.json   — component schema spec used by the seed script
scripts/seed-storyblok.ts   — Management API seeder
CLIENT_GUIDE.md             — end-user editing guide
```

## Deploy on Vercel

Production: [https://kaputei-mockup.vercel.app](https://kaputei-mockup.vercel.app)

Set the four Storyblok env vars (above) in Vercel → Project → Settings → Environment Variables. The Preview / Production scopes both need them.
