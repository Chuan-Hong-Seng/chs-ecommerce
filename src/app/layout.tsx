import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Noto_Sans_SC } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { TopBar } from "@/components/site/top-bar";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { FloatingLayer } from "@/components/site/floating-layer";
import "./globals.css";

// Brand typeface from the design canvas (variable weight).
const yati = localFont({
  src: "../fonts/YatiSans.ttf",
  variable: "--font-yati",
  weight: "100 900",
  display: "swap",
});

// Chinese fallback for product names and labels.
const notoSC = Noto_Sans_SC({
  variable: "--font-noto-sc",
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Chuan Hong Seng · Asian pantry, delivered",
    template: "%s · Chuan Hong Seng",
  },
  description:
    "Sauces, spices, snacks and dry goods from our own brands and partners across Asia. Free next-day delivery in Singapore above S$60. Trusted since 1976.",
};

export const viewport: Viewport = {
  themeColor: "#2a2520",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${yati.variable} ${notoSC.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-[14px] text-ink">
        <CartProvider>
          <TopBar />
          <SiteHeader />
          {children}
          <SiteFooter />
          <FloatingLayer />
        </CartProvider>
      </body>
    </html>
  );
}
