"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import { sgd } from "@/lib/format";
import { flashSale, todaysSpecial } from "@/lib/home-data";
import { useCountdownToMidnight } from "@/lib/use-countdown";
import { AddToCartButton } from "./qty-control";

function TodaysSpecial() {
  const { product, saving, claimed } = todaysSpecial;
  const clock = useCountdownToMidnight();
  const parts = [
    { v: clock.h, l: "HRS" },
    { v: clock.m, l: "MIN" },
    { v: clock.s, l: "SEC" },
  ];

  return (
    <div className="lift flex flex-col gap-3.5 rounded-[26px] bg-white p-4 shadow-[0_1px_2px_rgba(42,37,32,0.04),0_12px_32px_rgba(42,37,32,0.08)] md:flex-[1_1_360px] md:rounded-[32px] md:p-[22px]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-semibold tracking-[1.6px] text-gold">DEAL OF THE DAY</span>
          <h2 className="text-2xl font-bold tracking-[-0.02em] md:text-[28px]">Today&apos;s special</h2>
        </div>
        <span className="rounded-full bg-sale-soft px-3 py-1.5 text-[13px] font-bold text-sale">{saving}</span>
      </div>

      <div className="zoom-img relative overflow-hidden rounded-[22px]">
        <Image
          src={product.img}
          alt={`${product.brand} ${product.name}`}
          width={560}
          height={240}
          className="block h-[220px] w-full object-cover md:h-60"
        />
        <div
          className="absolute bottom-3 left-3 flex gap-1.5 rounded-2xl bg-white/95 p-1.5"
          role="timer"
          aria-label={`Deal ends in ${clock.text}`}
        >
          {parts.map((t) => (
            <span key={t.l} className="min-w-12 rounded-[11px] bg-ink py-1 text-center text-lg font-bold leading-tight text-white tabular-nums">
              {t.v}
              <br />
              <span className="text-[9px] font-medium tracking-[1px] text-beige">{t.l}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-0.5">
        <span className="text-[11px] font-semibold tracking-[1.2px] text-gold">{product.brand.toUpperCase()}</span>
        <Link href="/products" className="text-lg font-semibold hover:text-gold">
          {product.name}
        </Link>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="h-2 overflow-hidden rounded-full bg-cream">
          <span className="block h-2 rounded-full bg-gold" style={{ width: `${claimed}%` }} />
        </span>
        <span className="text-xs text-muted">Popular today — limited stock at this price</span>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-[26px] font-bold tracking-[-0.4px]">
          {sgd(product.price)} <s className="text-sm font-normal text-muted">{sgd(product.was)}</s>
        </span>
        <AddToCartButton id={product.id} label={product.name} />
      </div>
    </div>
  );
}

function FlashSale() {
  const { add } = useCart();
  const clock = useCountdownToMidnight();

  return (
    // Phones show the flash sale first (as in the mobile design); desktop puts it on the right.
    <div className="order-first flex min-w-0 flex-col gap-4 rounded-[26px] bg-ink py-[18px] md:order-none md:flex-[2_1_560px] md:gap-[18px] md:rounded-[32px] md:p-[26px]">
      <div className="flex flex-wrap items-center gap-3.5 px-4 md:px-0">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-semibold tracking-[1.6px] text-sand">LIMITED TIME</span>
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-white md:text-[28px]">
            Flash <span className="font-extrabold text-beige">sale</span>
          </h2>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-2 font-bold text-white tabular-nums">
          <span className="h-2 w-2 rounded-full bg-live shadow-[0_0_0_4px_rgba(240,68,56,0.25)]" />
          Ends in {clock.text}
        </span>
        <Link href="/flash-sale" className="ml-auto flex items-center gap-1.5 font-semibold text-beige hover:text-white">
          View all <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden />
        </Link>
      </div>

      {/* Phones: swipe sideways. Larger screens: a grid. */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 md:grid md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] md:overflow-visible md:px-0">
        {flashSale.map((p) => (
          <div key={p.id} className="lift flex w-[150px] shrink-0 snap-start flex-col gap-2 rounded-[22px] bg-white px-2.5 pb-3.5 pt-2.5 md:w-auto">
            <span className="zoom-img relative block h-[132px] overflow-hidden rounded-2xl">
              <Image src={p.img} alt={p.name} fill sizes="200px" className="object-cover" />
              <span className="absolute left-2 top-2 rounded-full bg-sale px-2 py-0.5 text-xs font-bold text-white">{p.badge}</span>
              <button
                type="button"
                onClick={() => add(p.id, p.name)}
                aria-label={`Add ${p.name} to cart`}
                className="press absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white"
              >
                <Plus className="h-4 w-4" strokeWidth={2.4} aria-hidden />
              </button>
            </span>
            <span className="px-1 text-[13px] font-medium leading-snug">{p.name}</span>
            <span className="px-1 font-bold">
              {sgd(p.price)} <s className="text-xs font-normal text-muted">{sgd(p.was)}</s>
            </span>
            <span className="flex flex-col gap-1 px-1">
              <span className="h-1.5 overflow-hidden rounded-full bg-cream">
                <span className="block h-1.5 rounded-full bg-sale" style={{ width: `${p.sold}%` }} />
              </span>
              <span className="text-[11px] font-semibold text-sale">Selling fast</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DealsSection() {
  return (
    <section className="flex flex-col gap-4 md:flex-row md:flex-wrap">
      <TodaysSpecial />
      <FlashSale />
    </section>
  );
}
