"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/home-data";
import { SectionHeading } from "./section-heading";

export function ProductRail({
  eyebrow,
  title,
  accent,
  href,
  items,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  href: string;
  items: Product[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="flex flex-col gap-4 md:gap-5">
      <SectionHeading eyebrow={eyebrow} title={title} accent={accent} href={href}>
        <span className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={`Scroll ${title} ${accent} left`}
            className="press flex h-[42px] w-[42px] items-center justify-center rounded-full border border-line bg-white"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.2} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={`Scroll ${title} ${accent} right`}
            className="press flex h-[42px] w-[42px] items-center justify-center rounded-full bg-ink text-white"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.2} aria-hidden />
          </button>
        </span>
      </SectionHeading>
      <div
        ref={track}
        className="-mx-4 grid snap-x snap-mandatory auto-cols-[168px] grid-flow-col gap-3 overflow-x-auto scroll-px-4 px-4 pb-3.5 pt-1 [scrollbar-color:#D9CDB8_transparent] [scrollbar-width:thin] sm:auto-cols-[220px] md:mx-0 md:auto-cols-[296px] md:gap-[18px] md:scroll-px-0 md:px-0.5"
      >
        {items.map((p) => (
          <div key={p.id} className="snap-start">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
