import Link from "next/link";
import { Building2, Truck } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-ink text-[12.5px] text-beige">
      <div className="mx-auto flex max-w-[1240px] items-center gap-6 px-4 py-2.5 sm:px-6">
        <span className="flex min-w-0 items-center gap-2">
          <Truck className="h-3.5 w-3.5 shrink-0 text-sand" aria-hidden />
          <span className="truncate">Free next-day delivery above S$60 · Order by 3 pm</span>
        </span>
        <span className="ml-auto hidden items-center gap-5 md:flex">
          <Link href="/business" className="inline-flex items-center gap-1.5 font-semibold text-honey hover:text-white">
            <Building2 className="h-3.5 w-3.5" aria-hidden />
            For business
          </Link>
          <Link href="/account/orders" className="hover:text-white">
            Track order
          </Link>
          <Link href="/help" className="hover:text-white">
            Help
          </Link>
        </span>
      </div>
    </div>
  );
}
