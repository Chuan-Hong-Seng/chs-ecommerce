"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import { sgd } from "@/lib/format";
import { slugify, type Product } from "@/lib/home-data";

const badgeTone = {
  sale: "bg-sale",
  new: "bg-green",
  rank: "bg-ink",
} as const;

export function ProductCard({ product: p }: { product: Product }) {
  const { qty, add, remove } = useCart();
  const [fav, setFav] = useState(false);
  const q = qty(p.id);
  const href = `/products/${slugify(`${p.brand} ${p.name}`)}`;

  return (
    <div className="lift flex h-full flex-col gap-2.5 rounded-[20px] border border-line-soft bg-white px-2 pb-3 pt-2 md:rounded-[24px] md:px-2.5 md:pb-3.5 md:pt-2.5">
      <div className="zoom-img relative aspect-square overflow-hidden rounded-[14px] bg-cream md:rounded-[18px]">
        <Link href={href} aria-label={`${p.brand} ${p.name}`} className="absolute inset-0">
          <Image src={p.img} alt="" fill sizes="(min-width: 768px) 296px, 168px" className="object-cover" />
        </Link>
        {p.badge && (
          <span className={`absolute left-2 top-2 rounded-lg px-2 py-1 text-[11px] font-bold tracking-[0.3px] text-white md:left-2.5 md:top-2.5 ${badgeTone[p.badgeTone ?? "sale"]}`}>
            {p.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => setFav((f) => !f)}
          aria-label={fav ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={fav}
          className="press absolute right-2 top-2 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/95"
        >
          <Heart className={`h-4 w-4 ${fav ? "fill-sale text-sale" : "text-ink"}`} strokeWidth={2} aria-hidden />
        </button>

        {q === 0 ? (
          <button
            type="button"
            onClick={() => add(p.id, p.name)}
            aria-label={`Add ${p.name} to cart`}
            className="press absolute bottom-2 right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand shadow-[0_6px_18px_rgba(42,30,15,0.22)] md:bottom-2.5 md:right-2.5"
          >
            <Plus className="h-5 w-5" strokeWidth={2.6} aria-hidden />
          </button>
        ) : (
          <div className="absolute inset-x-2 bottom-2 flex h-11 items-center justify-between rounded-full bg-brand px-[5px] shadow-[0_6px_18px_rgba(42,30,15,0.3)] md:inset-x-2.5 md:bottom-2.5">
            <button
              type="button"
              onClick={() => remove(p.id)}
              aria-label={`Remove one ${p.name}`}
              className="press flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/15 text-white"
            >
              <Minus className="h-4 w-4" aria-hidden />
            </button>
            <span className="text-[13px] font-bold text-white" aria-live="polite">
              {q} in cart
            </span>
            <button
              type="button"
              onClick={() => add(p.id, p.name)}
              aria-label={`Add one more ${p.name}`}
              className="press flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-brand"
            >
              <Plus className="h-4 w-4" aria-hidden />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-px px-1">
        <span className="flex flex-wrap items-baseline gap-1.5">
          <span className={`text-lg font-bold tracking-[-0.3px] md:text-xl ${p.badgeTone === "sale" ? "text-sale" : ""}`}>{sgd(p.price)}</span>
          {p.was != null && <s className="text-[13px] text-muted">{sgd(p.was)}</s>}
        </span>
      </div>

      <div className="flex flex-col gap-0.5 px-1">
        <Link href={`/brands/${slugify(p.brand)}`} className="text-[11px] font-semibold tracking-[1.1px] text-gold hover:text-brand">
          {p.brand.toUpperCase()}
        </Link>
        <Link href={href} className="line-clamp-2 min-h-[39px] text-[15px] font-medium leading-[1.3] hover:text-gold">
          {p.name}
        </Link>
        <span className="text-xs text-muted">
          {p.size} · {p.origin}
        </span>
      </div>
    </div>
  );
}
