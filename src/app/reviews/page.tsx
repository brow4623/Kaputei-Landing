import StickyNav from "@/components/StickyNav";
import Footer from "@/components/Footer";
import ProductReviews, { type ProductReview } from "@/components/ProductReviews";
import { getSiteContent } from "@/lib/site-content";
import reviewsData from "../../../content/product-reviews.json";

export const metadata = {
  title: "Customer Reviews — Kaputei",
  description:
    "Read verified customer reviews of Kaputei sauces, jams, honey, and pestos.",
};

export default async function ReviewsPage() {
  const { siteConfig } = await getSiteContent();
  const reviews = reviewsData.items as ProductReview[];

  return (
    <>
      <StickyNav config={siteConfig} />
      <main className="flex-1">
        <ProductReviews reviews={reviews} />
      </main>
      <Footer config={siteConfig} />
    </>
  );
}
