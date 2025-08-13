import { AppLayout } from "@/components/layout/AppLayout";
import { HeroSection } from "@/components/home/HeroSection";
import { CuisineCategories } from "@/components/home/CuisineCategories";
import { OffersCarousel } from "@/components/home/OffersCarousel";
import { FeaturedRestaurants } from "@/components/home/FeaturedRestaurants";
import { ExploreMenu } from "@/components/menu/ExploreMenu";
import { FloatingCart } from "@/components/cart/FloatingCart";

const Index = () => {
  return (
    <AppLayout>
      <div className="space-y-8">
        <HeroSection />
        <OffersCarousel />
        <CuisineCategories />
        <ExploreMenu />
        <FeaturedRestaurants />
      </div>
      <FloatingCart />
    </AppLayout>
  );
};

export default Index;
