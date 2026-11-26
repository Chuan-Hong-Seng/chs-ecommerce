"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Check } from "lucide-react";
import { useCart } from "@/lib/cart";
import { WhatsAppIcon } from "./social-links";

const COOKIE_KEY = "chs-cookie-choice";
const cookieListeners = new Set<() => void>();

function readCookieChoice() {
  try {
    return localStorage.getItem(COOKIE_KEY);
  } catch {
    return "unavailable";
  }
}

function saveCookieChoice(choice: "essential" | "all") {
  try {
    localStorage.setItem(COOKIE_KEY, choice);
  } catch {
    // Storage blocked: the banner just closes for this visit.
  }
  cookieListeners.forEach((l) => l());
}

const subscribeCookie = (cb: () => void) => {
  cookieListeners.add(cb);
  return () => cookieListeners.delete(cb);
};

function CookieBanner() {
  // Server render treats it as answered, so the banner never flashes before hydration.
  const choice = useSyncExternalStore(subscribeCookie, readCookieChoice, () => "server");
  if (choice !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="animate-pop-in pointer-events-auto w-full max-w-[420px] self-start rounded-[26px] bg-white p-5 shadow-[0_24px_60px_rgba(42,37,32,0.2)]"
    >
      <p className="text-[15px] font-semibold">We value your privacy</p>
      <p className="mt-2 leading-normal text-muted">
        We use cookies to run the store and measure our marketing.{" "}
        <Link href="/policies/cookies" className="text-gold underline">
          Cookie policy
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => saveCookieChoice("essential")}
          className="press h-11 flex-1 rounded-full bg-cream font-semibold text-brand"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => saveCookieChoice("all")}
          className="press h-11 flex-1 rounded-full bg-brand font-semibold text-white"
        >
          Accept all
        </button>
      </div>
    </div>
  );
}

function CartToast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div
      role="status"
      className="animate-pop-in pointer-events-auto flex items-center gap-3 rounded-full bg-ink py-2.5 pl-4 pr-2.5 text-white shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green">
        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
      </span>
      <span className="text-sm">{toast}</span>
      <Link href="/cart" className="rounded-full bg-white px-3.5 py-1.5 font-semibold text-ink">
        View cart
      </Link>
    </div>
  );
}

/** Things that float over the page: WhatsApp chat, cart toast and the cookie banner. */
export function FloatingLayer() {
  return (
    <>
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="press fixed bottom-4 right-4 z-30 flex h-14 items-center gap-2.5 rounded-full bg-green pl-2 pr-2 font-semibold text-white shadow-[0_10px_28px_rgba(31,122,77,0.35)] sm:bottom-6 sm:right-6 sm:pr-5"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
          <WhatsAppIcon className="h-[22px] w-[22px]" />
        </span>
        <span className="hidden sm:inline">Chat with us</span>
      </a>

      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex flex-col items-center gap-2.5 px-4 sm:bottom-6 sm:px-6">
        <CartToast />
        <CookieBanner />
      </div>
    </>
  );
}
