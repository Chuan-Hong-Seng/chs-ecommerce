import Image from "next/image";
import Link from "next/link";
import { allBrands, slugify } from "@/lib/home-data";
import { SectionHeading } from "./section-heading";

export function BrandMarquee() {
  // The list is doubled so the strip can loop seamlessly.
  const loop = [...allBrands, ...allBrands];
  return (
    <section className="flex flex-col gap-4 md:gap-5">
      <SectionHeading eyebrow="OUR BRANDS AND PARTNERS" title="Shop by" accent="brand" href="/brands" linkLabel="All brands A to Z" />
      <div className="overflow-hidden rounded-[22px] bg-cream py-3.5 md:rounded-[26px] md:py-[18px]">
        <div className="animate-marquee flex w-max gap-3 pl-3 md:gap-3.5 md:pl-3.5">
          {loop.map((b, i) => {
            const copy = i >= allBrands.length;
            return (
              <Link
                key={`${b.name}-${i}`}
                href={`/brands/${slugify(b.name)}`}
                aria-label={b.name}
                aria-hidden={copy}
                tabIndex={copy ? -1 : 0}
                className="lift flex h-[72px] w-[120px] shrink-0 items-center justify-center rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(42,37,32,0.05)] md:h-[92px] md:w-[150px] md:rounded-[20px] md:p-3.5"
              >
                <Image
                  src={b.logo}
                  alt={`${b.name} logo`}
                  width={122}
                  height={60}
                  className="h-auto max-h-[48px] w-auto max-w-full object-contain md:max-h-[60px]"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
