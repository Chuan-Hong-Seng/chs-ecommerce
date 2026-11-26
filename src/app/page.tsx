import { BrandMarquee } from "@/components/home/brand-marquee";
import { CategorySection } from "@/components/home/category-section";
import { DealsSection } from "@/components/home/deals-section";
import { Hero } from "@/components/home/hero";
import { ProductRail } from "@/components/home/product-rail";
import { productRails } from "@/lib/home-data";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[1240px] flex-col gap-8 px-4 pb-20 pt-4 sm:px-6 md:gap-16 md:pb-[72px] md:pt-6">
      <Hero />
      <CategorySection />
      <BrandMarquee />
      <DealsSection />
      {productRails.map((r) => (
        <ProductRail key={r.title} {...r} />
      ))}
    </main>
  );
}
