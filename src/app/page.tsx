import { HeroSlider } from "@/components/home/HeroSlider";
import { MostPopular } from "@/components/home/MostPopular";
import { ShopSection } from "@/components/home/ShopSection";
import { CategoryMagazine } from "@/components/home/CategoryMagazine";
import { LatestPosts } from "@/components/home/LatestPosts";
import { InstagramFeed } from "@/components/home/InstagramFeed";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <MostPopular />
      <ShopSection />
      <CategoryMagazine />
      <LatestPosts />
      <InstagramFeed />
      <Newsletter />
    </>
  );
}
