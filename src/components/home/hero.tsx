"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/lib/home-data";

const SLIDE_MS = 6000;

function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;
  const go = (i: number) => setIndex((i + count) % count);

  return (
    <div
      className="relative h-[460px] overflow-hidden rounded-[26px] bg-cream md:col-span-2 md:row-span-2 md:h-auto md:rounded-[32px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured"
    >
      {heroSlides.map((s, i) => {
        const active = i === index;
        const fade = `rgb(${s.bg})`;
        return (
          <div
            key={s.title}
            aria-hidden={!active}
            className="absolute inset-0 transition-opacity duration-[900ms]"
            style={{ opacity: active ? 1 : 0, pointerEvents: active ? "auto" : "none" }}
          >
            <Image
              src={s.img}
              alt=""
              fill
              priority={i === 0}
              sizes="(min-width: 768px) 820px, 100vw"
              className="object-cover"
              style={{ objectPosition: s.pos }}
            />
            {/* Desktop: fade from the left. Phone: fade from the top so the text sits above the product. */}
            <div
              className="absolute inset-0 hidden md:block"
              style={{
                background: `linear-gradient(90deg, ${fade} 0%, rgba(${s.bg},0.96) 30%, rgba(${s.bg},0.6) 46%, rgba(${s.bg},0) 62%)`,
              }}
            />
            <div
              className="absolute inset-0 md:hidden"
              style={{
                background: `linear-gradient(180deg, ${fade} 0%, rgba(${s.bg},0.92) 38%, rgba(${s.bg},0) 70%)`,
              }}
            />
            <div className="absolute inset-x-5 top-6 flex max-w-[380px] flex-col gap-3 md:inset-y-0 md:left-[52px] md:top-0 md:justify-center md:gap-[18px] md:pb-9">
              <span className="flex items-center gap-2 text-xs font-semibold tracking-[1.4px] text-gold">
                <span className="h-0.5 w-[18px] rounded bg-sand" />
                {s.eyebrow}
              </span>
              <h1 className="text-[34px] font-bold leading-[1.04] tracking-[-0.8px] md:text-[50px]">
                {s.title} <span className="text-gold">{s.accent}</span>
              </h1>
              <p className="text-[15px] leading-relaxed text-ink-soft md:text-base">{s.sub}</p>
              <Link
                href={s.href}
                tabIndex={active ? 0 : -1}
                className="press flex h-[50px] items-center gap-2.5 self-start rounded-full bg-ink pl-[26px] pr-[22px] font-semibold text-white shadow-[0_10px_24px_rgba(42,37,32,0.22)] hover:bg-brand"
              >
                {s.cta}
                <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden />
              </Link>
            </div>
          </div>
        );
      })}

      <div className="absolute inset-x-5 bottom-5 flex items-center gap-4 md:bottom-7 md:left-[52px] md:right-7">
        {/* On phones the counter sits over the photo, so it gets a frosted pill. */}
        <span className="flex items-center gap-3 rounded-full bg-white/80 px-3 py-1.5 backdrop-blur md:gap-4 md:bg-transparent md:p-0 md:backdrop-blur-none">
        <span className="text-[13px] font-semibold tabular-nums">
          0{index + 1}
          <span className="text-faint"> / 0{count}</span>
        </span>
        <div className="flex items-center gap-1.5">
          {heroSlides.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={active}
                className="flex h-5 items-center"
              >
                <span
                  className="relative block h-1.5 overflow-hidden rounded-full transition-[width] duration-300"
                  style={{ width: active ? 40 : 6, background: active ? "rgba(42,37,32,0.15)" : "rgba(42,37,32,0.25)" }}
                >
                  {active && (
                    <span
                      key={index}
                      className="absolute inset-0 origin-left rounded-full bg-ink"
                      style={{
                        animation: `slide-progress ${SLIDE_MS}ms linear both`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      onAnimationEnd={() => go(index + 1)}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
        </span>
        <span className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="press flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white/70 backdrop-blur"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.2} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="press flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.2} aria-hidden />
          </button>
        </span>
      </div>
    </div>
  );
}

function PromoTile({
  href,
  img,
  imgPos,
  label,
  eyebrow,
  title,
  accent,
}: {
  href: string;
  img: string;
  imgPos?: string;
  label?: string;
  eyebrow: string;
  title: string;
  accent: string;
}) {
  return (
    <Link
      href={href}
      className="lift zoom-img relative flex h-[200px] flex-col justify-between overflow-hidden rounded-[26px] bg-ink p-5 md:h-auto md:rounded-[32px] md:p-6"
    >
      <Image src={img} alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" style={{ objectPosition: imgPos }} />
      <span className="absolute inset-0 bg-[rgba(36,26,14,0.5)]" />
      {label ? (
        <span className="relative self-start rounded-[10px] bg-white px-3 py-1.5 text-[13px] font-extrabold tracking-[1.5px]">{label}</span>
      ) : (
        <span />
      )}
      <span className="relative flex items-end justify-between gap-2.5">
        <span className="flex flex-col gap-1">
          <span className="text-xs font-semibold tracking-[1px] text-beige-soft">{eyebrow}</span>
          <span className="text-[22px] font-bold leading-[1.12] tracking-[-0.02em] text-white md:text-[25px]">
            {title} <span className="font-extrabold text-beige">{accent}</span>
          </span>
        </span>
        <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-white">
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden />
        </span>
      </span>
    </Link>
  );
}

export function Hero() {
  return (
    <section className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4 md:[grid-auto-rows:220px]">
      <HeroSlider />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:contents">
        <PromoTile
          href="/brands/song-fa"
          img="/images/home/promo-song-fa.jpg"
          label="SONG FA"
          eyebrow="BEST SELLER"
          title="Bak kut teh"
          accent="spice packs"
        />
        <PromoTile
          href="/business"
          img="/images/home/promo-business.jpg"
          imgPos="50% 60%"
          eyebrow="FOR BUSINESSES"
          title="Wholesale,"
          accent="delivered by our own fleet"
        />
      </div>
    </section>
  );
}
