import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  href,
  linkLabel = "View all",
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-end gap-3">
      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] font-semibold tracking-[1.6px] text-gold">{eyebrow}</span>
        <h2 className="text-[22px] font-bold tracking-[-0.3px] md:text-4xl md:tracking-[-0.5px]">
          {title} <span className="font-extrabold text-gold">{accent}</span>
        </h2>
      </div>
      <div className="ml-auto flex items-center gap-2">
        {href && (
          <Link href={href} className="flex items-center gap-1.5 whitespace-nowrap font-semibold hover:text-gold">
            {linkLabel}
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden />
          </Link>
        )}
        {children}
      </div>
    </div>
  );
}
