# How to update your Kaputei website

Your website is edited through **Storyblok** — an online tool where you click on text and pictures directly on your page to change them. You do not need to install anything. You only need a web browser.

> Bookmark this page so you can find it again later.

---

## Quick start (the only 3 things you need to remember)

1. **Open** `https://app.storyblok.com` and sign in.
2. In the left sidebar click **Content** → **Home**.
3. In the preview on the right, **click any text or image** to edit it. When you are done, click the green **Publish** button at the top right.

That's it. Your changes go live on the website within about 1 minute.

---

## Editing text

1. In the editor, click directly on the headline, paragraph, button label, or any other piece of text on the page preview.
2. A panel opens on the right with that text in a box.
3. Type your new text.
4. Click **Save Draft** (top right) to keep working, or **Publish** to make it live.

> Tip: To undo, just type the old text back in. Storyblok also keeps a version history under **More → Versions** if you need to roll back further.

---

## Changing a picture

1. Click the picture you want to replace.
2. The panel on the right shows the image with a small **×** button on it.
3. Click the **×** to remove the current picture.
4. Click **Upload asset** and pick a picture from your computer.
5. Click **Publish** when you're happy.

> Pictures should ideally be at least 800 pixels wide. Storyblok will automatically resize them for the website.

---

## Adding a new section to the page

The page is made of "blocks". You can add, remove, or rearrange them.

### To add a block:

1. Hover between two existing blocks on the page preview — a **+** button appears.
2. Click **+** and pick a block type from the list:
   - **Hero** — the big section at the top
   - **Trust Signals** — the four-icon "Why Kaputei?" row
   - **Flavor Club Signup** — the email signup form
   - **Find Your Flavor Tabs** — the tabbed products section
   - **Featured Products** — the product grid
   - **Brand Story** — the narrative section
   - **Recipes** — the recipe cards with filters
   - **Instagram Feed** — the Instagram grid
   - **FAQ** — the accordion
   - **Testimonials** — customer quotes
3. Fill in the fields.
4. **Publish**.

### To remove a block:

1. Click the block in the preview.
2. In the right panel, scroll to the bottom and click **Delete**.

### To rearrange blocks:

1. In the left "Bloks" tree, find the block.
2. **Drag the handle** (the dots icon) up or down to reorder.

---

## Adding products, FAQ items, recipes, etc.

Each list section (Featured Products, FAQ, Recipes, Find Your Flavor Tabs) has an **Items** field at the bottom of its panel.

1. Click the section to open its panel.
2. Scroll to the **Items** list.
3. Click **+ Add** to add a new item, or the **trash icon** next to an existing item to remove it.
4. Drag the handle on the left to reorder.
5. **Publish** when done.

---

## Site-wide settings (logo, phone, email, social links)

Things that appear on every part of the page — the logo, WhatsApp number, email, social links, the announcement bar — are managed in a separate place:

1. Left sidebar → **Content** → **Site Config**.
2. Edit the fields. Most have a hint underneath that explains what to use.
3. **Publish**.

These cover:
- Logo, site name, tagline, phone, email
- WhatsApp number and the four standard WhatsApp messages
- Social links (Instagram, TikTok, Facebook, YouTube, X)
- The announcement banner (text + show/hide switch)
- Page title and description for Google
- The blue bar that appears at the bottom of phones

---

## Common tasks — exact clicks

### Change the headline at the top of the page

Content → Home → click the big headline in the preview → type new headline → **Publish**.

### Hide or show the announcement banner

Content → Site Config → "Announcement Banner" tab → flip the **Show Banner** switch → **Publish**.

### Update the WhatsApp number

Content → Site Config → change the **WhatsApp Phone** field (digits only, no `+`, country code first — e.g. `254710752751`) → **Publish**.

### Update a Featured Product

Content → Home → click the product card in the preview → change name, price, image, or shopify path → **Publish**.

### Add a new FAQ

Content → Home → click the FAQ section → scroll to **FAQ Items** → click **+ Add** → fill in question + answer → **Publish**.

---

## What if something goes wrong?

- **I accidentally deleted something.** Top right → **More** → **Versions** → pick an earlier version → **Restore**. Nothing is permanently lost.
- **I published a change and the site looks broken.** Open the previous version (same path above) and restore it. The live site will update within a minute.
- **The preview isn't loading.** Refresh the browser tab. If still nothing, check the website itself at `https://kaputeishop.com` — if the live site is fine, it's just a preview hiccup.
- **I can't log in.** Click "Forgot password" on the login page. If you don't get the reset email, contact your developer.

For anything else, contact your developer with a short description and a screenshot.

---

## What you should not edit

These exist in Storyblok but should be left alone unless you know what you're doing:

- **Field labelled "Consent Version"** under Flavor Club — only change this if you change the consent text itself. It tracks which version of the consent each subscriber agreed to.
- **The `id` fields** under "Find Your Flavor Tabs" (e.g. `choma`, `sauces`) — these are used in the code. Renaming a label is fine; renaming an id will break things.
- **Anything in `Settings`** (sidebar gear icon) — that's developer configuration.
