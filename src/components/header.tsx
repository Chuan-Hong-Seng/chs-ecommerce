import Link from "next/link";
import {
  Building2,
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  Truck,
  User,
} from "lucide-react";

const categories = [
  "Rice & Grains",
  "Oil & Sauces",
  "Dried Goods",
  "Beverages",
  "Snacks",
  "Household",
];

const brands = ["Brand A", "Brand B", "Brand C", "Brand D"];

function slug(text: string) {
  return text.toLowerCase().replace(/&/g, "and").replace(/\s+/g, "-");
}

function Dropdown({
  label,
  items,
  basePath,
  variant,
}: {
  label: string;
  items: string[];
  basePath: string;
  variant: "primary" | "plain";
}) {
  const summaryClass =
    variant === "primary"
      ? "flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 font-semibold text-white hover:bg-brand-dark"
      : "flex items-center gap-1.5 px-2 py-2.5 font-medium hover:text-brand";

  return (
    <details className="group relative">
      <summary
        className={`${summaryClass} cursor-pointer list-none whitespace-nowrap [&::-webkit-details-marker]:hidden`}
      >
        {variant === "primary" && <Menu className="h-5 w-5" />}
        {label}
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute left-0 top-full z-50 mt-2 w-56 rounded-lg border border-cream-border bg-white py-2 shadow-lg">
        {items.map((item) => (
          <li key={item}>
            <Link
              href={`${basePath}/${slug(item)}`}
              className="block px-4 py-2 text-sm hover:bg-cream"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Header() {
  const cartCount = 0;

  return (
    <header className="border-b border-gray-200 bg-white">
      {/* Top bar */}
      <div className="bg-topbar text-sm text-white/90">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-4">
          <p className="flex items-center gap-2 truncate">
            <Truck className="h-4 w-4 shrink-0" />
            <span className="truncate">
              Free next-day delivery above S$60 · Order by 3 pm
            </span>
          </p>
          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/business"
              className="flex items-center gap-1.5 font-medium text-gold hover:underline"
            >
              <Building2 className="h-4 w-4" />
              For business
            </Link>
            <Link href="/track-order" className="hover:underline">
              Track order
            </Link>
            <Link href="/help" className="hover:underline">
              Help
            </Link>
          </nav>
        </div>
      </div>

      {/* Main row */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-4 md:flex-nowrap md:gap-8">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-brand/40 text-2xl font-bold text-brand">
            金
          </span>
          <span className="text-xl font-bold tracking-tight sm:text-2xl">
            Chuan Hong Seng
          </span>
        </Link>

        <form
          action="/search"
          role="search"
          className="order-last w-full md:order-none md:flex-1"
        >
          <label className="flex items-center gap-3 rounded-xl border border-cream-border bg-cream px-4 py-3 focus-within:border-brand">
            <Search className="h-5 w-5 shrink-0 text-brand" />
            <input
              type="search"
              name="q"
              placeholder="Search products and brands"
              className="w-full bg-transparent text-base outline-none placeholder:text-gray-500"
            />
          </label>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
          <Link
            href="/account"
            aria-label="Account"
            className="rounded-full p-2 hover:bg-cream"
          >
            <User className="h-6 w-6" />
          </Link>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="rounded-full p-2 hover:bg-cream"
          >
            <Heart className="h-6 w-6" />
          </Link>
          <Link
            href="/cart"
            aria-label={`Cart, ${cartCount} items`}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white hover:bg-brand-dark"
          >
            <ShoppingCart className="h-6 w-6" />
            <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-gray-500 px-1 text-xs font-semibold">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Nav row */}
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-4 pb-3 sm:gap-8">
        <Dropdown
          label="All categories"
          items={categories}
          basePath="/categories"
          variant="primary"
        />
        <Dropdown
          label="Brands"
          items={brands}
          basePath="/brands"
          variant="plain"
        />
        <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap sm:gap-10">
          <Link href="/todays-special" className="font-medium hover:text-brand">
            Today&apos;s special
          </Link>
          <Link
            href="/flash-sale"
            className="flex items-center gap-2 font-semibold text-sale hover:underline"
          >
            <span className="h-2 w-2 rounded-full bg-sale" />
            Flash sale
          </Link>
          <Link href="/new-arrivals" className="font-medium hover:text-brand">
            New arrivals
          </Link>
        </div>
      </nav>
    </header>
  );
}
