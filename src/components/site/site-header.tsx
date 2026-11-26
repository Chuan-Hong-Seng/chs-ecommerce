"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { CategoryIcon } from "@/components/category-icon";
import { useCart } from "@/lib/cart";
import {
  brandMenu,
  categories,
  ownBrands,
  searchTrending,
  slugify,
} from "@/lib/home-data";

type Menu = "categories" | "brands" | null;

const quickLinks = [
  { href: "/todays-special", label: "Today's special" },
  { href: "/flash-sale", label: "Flash sale", hot: true },
  { href: "/new-arrivals", label: "New arrivals" },
];

const searchHits = [
  { name: "Nong Geng Ji garlic and ginger chopped chilli", cat: "Sauces and pastes", img: "/images/products/ngj-garlic.jpg" },
  { name: "Song Fa Bak Kut Teh Spice Pack", cat: "Sauces and pastes", img: "/images/products/song-fa-bak-kut-teh.jpg" },
];

function CartButton() {
  const { count, bump } = useCart();
  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} items`}
      className="press relative flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white"
    >
      <ShoppingCart className="h-5 w-5" aria-hidden />
      <span
        key={bump}
        className="animate-pop-in absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-sand px-1 text-[11px] font-bold"
      >
        {count}
      </span>
    </Link>
  );
}

function SearchBox() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative min-w-0 flex-1">
      <form
        action="/search"
        role="search"
        className="flex h-11 items-center gap-2.5 rounded-xl border border-line bg-cream-soft px-4 focus-within:border-sand"
      >
        <Search className="h-[18px] w-[18px] shrink-0 text-gold" aria-hidden />
        <input
          type="search"
          name="q"
          aria-label="Search products or brands"
          placeholder="Search products and brands"
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
        />
      </form>
      {open && (
        <div className="animate-pop-in absolute inset-x-0 top-[54px] z-40 flex flex-col gap-0.5 rounded-[22px] bg-white p-3.5 shadow-[0_20px_50px_rgba(42,37,32,0.16)]">
          <span className="px-2.5 py-1 text-[11px] font-semibold tracking-[1.2px] text-gold">TRENDING</span>
          <div className="flex flex-wrap gap-1.5 px-2 pb-2 pt-1">
            {searchTrending.map((t) => (
              <Link
                key={t}
                href={`/search?q=${encodeURIComponent(t)}`}
                className="rounded-full bg-cream px-3 py-1.5 hover:text-gold"
              >
                {t}
              </Link>
            ))}
          </div>
          <span className="px-2.5 pb-1 pt-2 text-[11px] font-semibold tracking-[1.2px] text-gold">PRODUCTS</span>
          {searchHits.map((h) => (
            <Link key={h.name} href="/products" className="flex items-center gap-3 rounded-[14px] px-2.5 py-2 hover:bg-cream-soft">
              <Image src={h.img} alt="" width={44} height={44} className="h-11 w-11 rounded-xl object-cover" />
              <span className="flex flex-col">
                <span className="font-medium">{h.name}</span>
                <span className="text-xs text-muted">{h.cat}</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function CategoriesPanel() {
  return (
    <div className="grid gap-x-7 gap-y-6 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
      {categories.map((c) => (
        <div key={c.name} className="flex flex-col gap-[7px]">
          <Link href={`/categories/${slugify(c.name)}`} className="flex items-center gap-2.5 text-[15px] font-semibold hover:text-gold">
            <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-cream">
              <CategoryIcon name={c.icon} className="h-[18px] w-[18px] text-gold" strokeWidth={1.8} />
            </span>
            {c.name}
          </Link>
          {c.subs.map((s) => (
            <Link key={s} href={`/categories/${slugify(c.name)}/${slugify(s)}`} className="pl-[42px] text-muted hover:text-gold">
              {s}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}

function BrandsPanel() {
  const col = "flex flex-col gap-2";
  const head = "text-[11px] font-semibold tracking-[1.2px] text-gold";
  return (
    <div className="grid gap-x-7 gap-y-6 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
      <div className={col}>
        <span className={head}>OUR OWN BRANDS</span>
        {ownBrands.map((b) => (
          <Link key={b.name} href={`/brands/${slugify(b.name)}`} className="hover:text-gold">
            {b.name}
          </Link>
        ))}
      </div>
      <div className={col}>
        <span className={head}>EXCLUSIVE PARTNERS</span>
        {brandMenu.partners.map((b) => (
          <Link key={b} href={`/brands/${slugify(b)}`} className="hover:text-gold">
            {b}
          </Link>
        ))}
      </div>
      <div className={col}>
        <span className={head}>BY ORIGIN</span>
        {brandMenu.origins.map((o) => (
          <Link key={o} href={`/brands?origin=${slugify(o)}`} className="hover:text-gold">
            {o}
          </Link>
        ))}
      </div>
      <Link
        href="/brands"
        className="lift flex min-h-[150px] flex-col justify-end gap-1.5 rounded-[20px] bg-brand p-5 text-white"
      >
        <span className="text-[21px] font-bold tracking-[-0.02em]">All brands A to Z</span>
        <span className="font-semibold text-beige">Browse the directory →</span>
      </Link>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" aria-label="Close menu" onClick={onClose} className="absolute inset-0 bg-ink/40" />
      <div className="animate-pop-in absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="text-base font-bold">Menu</span>
          <button type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-cream">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {quickLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={onClose}
              className={`flex items-center gap-2 rounded-xl px-3 py-3 font-semibold hover:bg-cream ${l.hot ? "text-sale" : ""}`}
            >
              {l.hot && <span className="h-[7px] w-[7px] rounded-full bg-live" />}
              {l.label}
            </Link>
          ))}
          <span className="px-3 pb-1 pt-4 text-[11px] font-semibold tracking-[1.2px] text-gold">ALL CATEGORIES</span>
          {categories.map((c) => (
            <Link
              key={c.name}
              href={`/categories/${slugify(c.name)}`}
              onClick={onClose}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium hover:bg-cream"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-cream">
                <CategoryIcon name={c.icon} className="h-[18px] w-[18px] text-gold" strokeWidth={1.8} />
              </span>
              {c.name}
            </Link>
          ))}
          <Link href="/brands" onClick={onClose} className="mt-2 rounded-xl px-3 py-3 font-semibold hover:bg-cream">
            Brands A to Z
          </Link>
          <div className="mt-4 flex flex-col gap-1 border-t border-line pt-4">
            <Link href="/business" onClick={onClose} className="flex items-center gap-2 rounded-xl px-3 py-3 font-semibold text-gold hover:bg-cream">
              <Building2 className="h-4 w-4" aria-hidden /> For business
            </Link>
            <Link href="/account" onClick={onClose} className="rounded-xl px-3 py-3 hover:bg-cream">
              My account
            </Link>
            <Link href="/account/orders" onClick={onClose} className="rounded-xl px-3 py-3 hover:bg-cream">
              Track order
            </Link>
            <Link href="/help" onClick={onClose} className="rounded-xl px-3 py-3 hover:bg-cream">
              Help
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [menu, setMenu] = useState<Menu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close the mega menu on outside click or Escape.
  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const toggle = (m: Exclude<Menu, null>) => setMenu((cur) => (cur === m ? null : m));
  const navBtn = (active: boolean) =>
    `press flex h-[38px] items-center gap-2 rounded-[10px] px-3.5 font-semibold ${active ? "bg-brand text-white" : "text-ink hover:bg-cream"}`;

  return (
    <header className="sticky top-0 z-20 bg-white/95 shadow-[0_1px_0_#EDE5D6] backdrop-blur">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-3 gap-y-2.5 px-4 pb-3 pt-2.5 sm:px-6 md:flex-nowrap md:gap-7 md:py-3.5">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Menu"
          className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-cream md:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden />
        </button>

        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image src="/images/logo.png" alt="" width={42} height={42} className="h-9 w-9 md:h-[42px] md:w-[42px]" priority />
          <span className="text-[17px] font-bold tracking-[-0.4px] md:text-xl">Chuan Hong Seng</span>
        </Link>

        <div className="order-last w-full md:order-none md:flex-1">
          <SearchBox />
        </div>

        <div className="ml-auto flex items-center gap-1 md:gap-2">
          <Link href="/account" aria-label="Account" className="press hidden h-10 w-10 items-center justify-center rounded-full text-brand hover:bg-cream md:flex">
            <User className="h-5 w-5" strokeWidth={1.9} aria-hidden />
          </Link>
          <Link href="/account/favourites" aria-label="Wishlist" className="press flex h-10 w-10 items-center justify-center rounded-full text-brand hover:bg-cream">
            <Heart className="h-5 w-5" strokeWidth={1.9} aria-hidden />
          </Link>
          <CartButton />
        </div>
      </div>

      <nav ref={navRef} aria-label="Shop" className="relative hidden md:block">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-1 px-6 pb-3 text-sm font-medium">
          <button type="button" aria-expanded={menu === "categories"} onClick={() => toggle("categories")} className={navBtn(true)}>
            <Menu className="h-4 w-4" strokeWidth={2.2} aria-hidden />
            All categories
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${menu === "categories" ? "rotate-180" : ""}`} strokeWidth={2.2} aria-hidden />
          </button>
          <button type="button" aria-expanded={menu === "brands"} onClick={() => toggle("brands")} className={navBtn(menu === "brands")}>
            Brands
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${menu === "brands" ? "rotate-180" : ""}`} strokeWidth={2.2} aria-hidden />
          </button>
          <span className="w-3" />
          {quickLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 hover:bg-cream ${l.hot ? "font-semibold text-sale" : ""}`}
            >
              {l.hot && <span className="h-[7px] w-[7px] rounded-full bg-live" />}
              {l.label}
            </Link>
          ))}
        </div>

        {menu && (
          <div className="absolute inset-x-0 top-full z-30 px-6">
            <div className="animate-pop-in mx-auto max-w-[1192px] rounded-[26px] bg-white p-7 shadow-[0_24px_60px_rgba(42,37,32,0.18)]">
              {menu === "categories" ? <CategoriesPanel /> : <BrandsPanel />}
              {menu === "categories" && (
                <Link href="/categories" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-gold hover:text-brand">
                  View all categories <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </header>
  );
}
