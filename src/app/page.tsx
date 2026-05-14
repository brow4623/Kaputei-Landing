import StickyNav from "@/components/StickyNav";
import Hero from "@/components/Hero";
import WhyKaputei from "@/components/WhyKaputei";
import FlavorClub from "@/components/FlavorClub";
import FindYourFlavor from "@/components/FindYourFlavor";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandStory from "@/components/BrandStory";
import Recipes from "@/components/Recipes";
import InstagramFeed from "@/components/InstagramFeed";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <StickyNav />
      <main className="flex-1">
        <Hero />
        <WhyKaputei />
        <FlavorClub />
        <FindYourFlavor />
        <FeaturedProducts />
        <BrandStory />
        <Recipes />
        <InstagramFeed />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
