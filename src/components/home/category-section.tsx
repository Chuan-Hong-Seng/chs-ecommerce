import Image from "next/image";
import Link from "next/link";
import { CategoryIcon } from "@/components/category-icon";
import { featuredCategories, iconCategories, slugify } from "@/lib/home-data";
import { SectionHeading } from "./section-heading";

export function CategorySection() {
  return (
    <section className="flex flex-col gap-4 md:gap-5">
      <SectionHeading eyebrow="BROWSE THE AISLES" title="Shop by" accent="category" href="/categories" />
      <div className="grid grid-cols-4 gap-2.5 md:grid-cols-8 md:gap-3 md:[grid-auto-rows:132px]">
        {featuredCategories.map((c) => (
          <Link
            key={c.name}
            href={`/categories/${slugify(c.name)}`}
            className="lift zoom-img relative col-span-2 flex h-[200px] flex-col justify-end overflow-hidden rounded-[22px] bg-ink p-4 md:row-span-2 md:h-auto md:rounded-[26px] md:p-5"
          >
            <Image src={c.img} alt="" fill sizes="(min-width: 768px) 300px, 50vw" className="object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,26,14,0)_30%,rgba(36,26,14,0.5)_60%,rgba(36,26,14,0.88)_100%)]" />
            <span className="relative flex flex-col gap-1">
              <span className="text-[11px] font-semibold tracking-[1.2px] text-beige-soft">{c.tag}</span>
              <span className="text-lg font-bold leading-[1.1] text-white md:text-2xl">{c.name}</span>
              <span className="mt-1.5 hidden flex-wrap gap-1.5 sm:flex">
                {c.chips.map((ch) => (
                  <span key={ch} className="rounded-full bg-white/[0.18] px-2.5 py-1 text-xs text-white">
                    {ch}
                  </span>
                ))}
              </span>
            </span>
          </Link>
        ))}
        {iconCategories.map((c) => (
          <Link
            key={c.name}
            href={c.icon === "all" ? "/categories" : `/categories/${slugify(c.name)}`}
            className="lift group flex flex-col items-center justify-center gap-2 rounded-[18px] bg-white px-1.5 py-3 text-center text-[11.5px] font-semibold leading-tight tracking-[-0.1px] shadow-[0_1px_2px_rgba(42,37,32,0.04),0_6px_18px_rgba(42,37,32,0.05)] md:gap-2.5 md:rounded-[22px] md:px-2 md:py-4 md:text-[13px]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(150deg,#FCF8F0_0%,#F1E6D2_100%)] shadow-[inset_0_0_0_1px_rgba(168,150,120,0.25),inset_0_-6px_12px_rgba(168,150,120,0.12)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-[4deg] md:h-[60px] md:w-[60px] md:rounded-[20px]">
              <CategoryIcon name={c.icon} className="h-6 w-6 text-brand md:h-7 md:w-7" strokeWidth={1.6} />
            </span>
            {c.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
