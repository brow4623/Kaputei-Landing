import { config, singleton, fields } from "@keystatic/core";

const hasGitHubStorageConfig = Boolean(
  process.env.KEYSTATIC_GITHUB_REPO_OWNER &&
    process.env.KEYSTATIC_GITHUB_REPO_NAME &&
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
    process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
    process.env.KEYSTATIC_SECRET,
);

export default config({
  storage:
    process.env.NODE_ENV === "development" || !hasGitHubStorageConfig
      ? { kind: "local" }
      : {
          kind: "github",
          repo: {
            owner: process.env.KEYSTATIC_GITHUB_REPO_OWNER!,
            name: process.env.KEYSTATIC_GITHUB_REPO_NAME!,
          },
        },

  ui: {
    brand: { name: "Kaputei CMS" },
    navigation: {
      "Site Settings": ["siteConfig", "seo", "promoBanner"],
      Hero: ["hero"],
      Products: ["featuredProducts", "flavorCategories"],
      Content: ["brandStory", "trustSignals", "recipes", "testimonials"],
      "Forms & Messaging": ["flavorClub", "whatsappMessages", "faqItems"],
      Instagram: ["instagramFallbackPosts"],
    },
  },

  singletons: {
    siteConfig: singleton({
      label: "Site Config",
      path: "content/site-config",
      format: { data: "json" },
      schema: {
        name: fields.text({ label: "Site Name" }),
        tagline: fields.text({ label: "Tagline" }),
        shopifyDomain: fields.text({ label: "Shopify Domain (full URL)" }),
        whatsappPhone: fields.text({
          label: "WhatsApp Number (digits only, no +)",
        }),
        email: fields.text({ label: "Contact Email" }),
        phone: fields.text({ label: "Display Phone Number" }),
        logoUrl: fields.text({ label: "Logo Image URL" }),
        privacyPolicyUrl: fields.text({ label: "Privacy Policy URL" }),
        promotionTermsUrl: fields.text({ label: "Terms URL" }),
        instagramHandle: fields.text({ label: "Instagram Handle" }),
        tiktokHandle: fields.text({ label: "TikTok Handle" }),
        facebookUrl: fields.text({ label: "Facebook URL" }),
        instagramUrl: fields.text({ label: "Instagram URL" }),
        tiktokUrl: fields.text({ label: "TikTok URL" }),
        youtubeUrl: fields.text({
          label: "YouTube URL",
          validation: { isRequired: false },
        }),
        xUrl: fields.text({
          label: "X / Twitter URL",
          validation: { isRequired: false },
        }),
      },
    }),

    seo: singleton({
      label: "SEO",
      path: "content/seo",
      format: { data: "json" },
      schema: {
        title: fields.text({ label: "Page Title" }),
        description: fields.text({
          label: "Meta Description",
          multiline: true,
        }),
        canonical: fields.text({ label: "Canonical URL" }),
        ogImage: fields.text({ label: "OG Image Path" }),
      },
    }),

    promoBanner: singleton({
      label: "Announcement Banner",
      path: "content/promo-banner",
      format: { data: "json" },
      schema: {
        text: fields.text({
          label: "Banner Text",
          description:
            "Text shown in the top bar. Use · as a separator between items.",
        }),
        visible: fields.checkbox({
          label: "Show Banner",
          defaultValue: true,
        }),
      },
    }),

    hero: singleton({
      label: "Hero Section",
      path: "content/hero",
      format: { data: "json" },
      schema: {
        badge: fields.text({ label: "Badge (above headline)" }),
        headline: fields.text({ label: "Headline", multiline: true }),
        subheadline: fields.text({ label: "Subheadline", multiline: true }),
        primaryCtaLabel: fields.text({ label: "Primary Button Text" }),
        secondaryCtaLabel: fields.text({ label: "Secondary Button Text" }),
        secondaryCtaHref: fields.text({
          label: "Secondary Button Shopify Path",
        }),
        images: fields.array(
          fields.object({
            src: fields.text({ label: "Image URL" }),
            alt: fields.text({ label: "Alt Text" }),
          }),
          {
            label: "Product Images",
            itemLabel: (props) => props.fields.alt.value || "Image",
          }
        ),
        stats: fields.array(
          fields.object({
            value: fields.text({ label: "Stat Value" }),
            label: fields.text({ label: "Stat Label" }),
          }),
          {
            label: "Stats",
            itemLabel: (props) =>
              `${props.fields.value.value} ${props.fields.label.value}`,
          }
        ),
      },
    }),

    brandStory: singleton({
      label: "Brand Story",
      path: "content/brand-story",
      format: { data: "json" },
      schema: {
        heading: fields.text({ label: "Heading", multiline: true }),
        paragraphs: fields.array(
          fields.text({ label: "Paragraph", multiline: true }),
          {
            label: "Paragraphs",
            itemLabel: (props) =>
              props.value?.slice(0, 60) + "..." || "Paragraph",
          }
        ),
        ctaLabel: fields.text({ label: "Button Text" }),
        ctaHref: fields.text({ label: "Button Shopify Path" }),
      },
    }),

    flavorClub: singleton({
      label: "Flavor Club Signup",
      path: "content/flavor-club",
      format: { data: "json" },
      schema: {
        heading: fields.text({ label: "Heading" }),
        description: fields.text({ label: "Description", multiline: true }),
        consentText: fields.text({ label: "Consent Checkbox Text", multiline: true }),
        consentVersion: fields.text({
          label: "Consent Version",
          description: "Update this when the consent text changes.",
        }),
        successMessage: fields.text({
          label: "Success Message",
          multiline: true,
        }),
        categoryOptions: fields.array(
          fields.text({ label: "Category Option" }),
          {
            label: "Favourite Category Options",
            itemLabel: (props) => props.value || "Option",
          }
        ),
      },
    }),

    whatsappMessages: singleton({
      label: "WhatsApp Messages",
      path: "content/whatsapp-messages",
      format: { data: "json" },
      schema: {
        general: fields.text({
          label: "General Message",
          multiline: true,
          description:
            "Default message when user taps the WhatsApp button.",
        }),
        productTemplate: fields.text({
          label: "Product Message Template",
          multiline: true,
          description:
            "Use {{product}} where the product name should appear.",
        }),
        bulk: fields.text({
          label: "Bulk / Catering Message",
          multiline: true,
        }),
        flavorClub: fields.text({
          label: "Flavor Club Welcome Message",
          multiline: true,
        }),
      },
    }),

    trustSignals: singleton({
      label: "Why Kaputei (Trust Signals)",
      path: "content/trust-signals",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            title: fields.text({ label: "Title" }),
            description: fields.text({ label: "Description", multiline: true }),
            icon: fields.select({
              label: "Icon",
              options: [
                { label: "Shield", value: "shield" },
                { label: "Globe", value: "globe" },
                { label: "Heart", value: "heart" },
                { label: "Truck", value: "truck" },
              ],
              defaultValue: "shield",
            }),
          }),
          {
            label: "Trust Signals",
            itemLabel: (props) => props.fields.title.value || "Signal",
          }
        ),
      },
    }),

    featuredProducts: singleton({
      label: "Featured Products",
      path: "content/featured-products",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            name: fields.text({ label: "Product Name" }),
            useCase: fields.text({ label: "Use Case / Tagline" }),
            image: fields.text({ label: "Image URL" }),
            shopifyPath: fields.text({
              label: "Shopify Path",
              description: "e.g. /products/choma-sauce",
            }),
            price: fields.text({
              label: "Price",
              description: "Leave blank unless the price is current and verified.",
              validation: { isRequired: false },
            }),
            badge: fields.text({
              label: "Badge",
              description: "Leave blank unless the badge is current and verified.",
              validation: { isRequired: false },
            }),
          }),
          {
            label: "Featured Products",
            itemLabel: (props) => props.fields.name.value || "Product",
          }
        ),
      },
    }),

    faqItems: singleton({
      label: "FAQ",
      path: "content/faq-items",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            question: fields.text({ label: "Question" }),
            answer: fields.text({ label: "Answer", multiline: true }),
          }),
          {
            label: "FAQ Items",
            itemLabel: (props) => props.fields.question.value || "Question",
          }
        ),
      },
    }),

    testimonials: singleton({
      label: "Testimonials",
      path: "content/testimonials",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            name: fields.text({ label: "Name" }),
            location: fields.text({ label: "Location" }),
            text: fields.text({ label: "Feedback Text", multiline: true }),
            rating: fields.integer({
              label: "Star Rating",
              defaultValue: 5,
              validation: { min: 1, max: 5 },
            }),
            product: fields.text({ label: "Product" }),
          }),
          {
            label: "Testimonials",
            itemLabel: (props) => props.fields.name.value || "Testimonial",
          }
        ),
      },
    }),

    recipes: singleton({
      label: "Recipes",
      path: "content/recipes",
      format: { data: "json" },
      schema: {
        filters: fields.array(
          fields.text({ label: "Filter Name" }),
          {
            label: "Recipe Filters",
            itemLabel: (props) => props.value || "Filter",
          }
        ),
        items: fields.array(
          fields.object({
            title: fields.text({ label: "Recipe Title" }),
            description: fields.text({ label: "Description", multiline: true }),
            image: fields.text({ label: "Image URL" }),
            relatedProduct: fields.text({ label: "Related Product Name" }),
            shopifyPath: fields.text({ label: "Product Shopify Path" }),
            filter: fields.text({
              label: "Filter Category",
              description:
                "Must match one of the filter names above (e.g. Choma, Breakfast, Quick Meals, Snacks)",
            }),
          }),
          {
            label: "Recipes",
            itemLabel: (props) => props.fields.title.value || "Recipe",
          }
        ),
      },
    }),

    flavorCategories: singleton({
      label: "Find Your Flavor Tabs",
      path: "content/flavor-categories",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            id: fields.text({
              label: "ID",
              description: "Unique slug, no spaces (e.g. choma, sauces, jams)",
            }),
            label: fields.text({ label: "Tab Label" }),
            description: fields.text({ label: "Tab Description", multiline: true }),
            shopifyCollectionPath: fields.text({
              label: "Shopify Collection Path",
            }),
            whatsappMessage: fields.text({
              label: "WhatsApp Message for this Tab",
              multiline: true,
            }),
            products: fields.array(
              fields.object({
                name: fields.text({ label: "Product Name" }),
                useCase: fields.text({ label: "Use Case" }),
                image: fields.text({ label: "Image URL" }),
                shopifyPath: fields.text({ label: "Shopify Path" }),
              }),
              {
                label: "Products in this Tab",
                itemLabel: (props) => props.fields.name.value || "Product",
              }
            ),
          }),
          {
            label: "Flavor Categories",
            itemLabel: (props) => props.fields.label.value || "Category",
          }
        ),
      },
    }),

    instagramFallbackPosts: singleton({
      label: "Instagram Fallback Posts",
      path: "content/instagram-fallback-posts",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            imageUrl: fields.text({ label: "Image URL" }),
            permalink: fields.text({ label: "Link (permalink)" }),
            caption: fields.text({ label: "Caption", multiline: true }),
          }),
          {
            label: "Fallback Posts",
            itemLabel: (props) => props.fields.caption.value?.slice(0, 40) || "Post",
          }
        ),
      },
    }),
  },
});
