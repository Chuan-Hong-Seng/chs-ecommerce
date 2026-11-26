import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/home-data";
import { SocialLinks } from "./social-links";

const columns = [
  {
    title: "SHOP",
    links: [
      ["Today's special", "/todays-special"],
      ["Flash sale", "/flash-sale"],
      ["New arrivals", "/new-arrivals"],
      ["Best sellers", "/best-sellers"],
    ],
  },
  {
    title: "BUSINESS",
    links: [
      ["Shop for business", "/business"],
      ["Apply for a business account", "/business/apply"],
      ["Request a quote", "/business/quote"],
    ],
  },
  {
    title: "HELP",
    links: [
      ["Contact us", "/help#contact"],
      ["Track order", "/account/orders"],
      ["FAQs", "/help"],
      ["WhatsApp support", "/help#whatsapp"],
    ],
  },
  {
    title: "POLICIES",
    links: [
      ["Privacy policy (PDPA)", "/policies/privacy"],
      ["Terms of sale", "/policies/terms"],
      ["Returns and refunds", "/policies/returns"],
      ["Delivery policy", "/policies/delivery"],
      ["Cookie policy", "/policies/cookies"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-night text-beige">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-4 pb-10 pt-10 sm:px-6 md:gap-10 md:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-night-line pb-8 md:pb-9">
          <p className="max-w-[560px] text-[28px] font-bold leading-[1.05] tracking-[-0.02em] text-white md:text-[44px]">
            The mark you can <span className="font-extrabold text-sand">count on</span>, since {company.since}.
          </p>
          <form action="/newsletter" className="flex w-full gap-2 md:w-auto md:flex-[0_1_420px]">
            <input
              type="email"
              name="email"
              aria-label="Email for newsletter"
              placeholder="Your email for weekly deals"
              className="h-[50px] min-w-0 flex-1 rounded-full bg-night-soft px-5 text-white outline-none placeholder:text-stone focus:ring-2 focus:ring-sand"
            />
            <button type="submit" className="press h-[50px] rounded-full bg-beige px-5 font-semibold text-ink hover:bg-white">
              Subscribe
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-8 leading-8 md:grid-cols-[1.6fr_repeat(4,minmax(0,1fr))]">
          <div className="col-span-2 flex flex-col gap-2.5 md:col-span-1">
            <Image src="/images/logo.png" alt="Chuan Hong Seng logo" width={60} height={60} />
            <span className="leading-relaxed text-stone">
              {company.address.join(", ")}
              <br />
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </span>
            <SocialLinks />
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-1.5 text-[11px] font-semibold tracking-[1.4px] text-sand">{col.title}</p>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-night-line">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-4 py-[18px] text-[13px] text-stone sm:px-6">
          <span>
            © {company.copyrightYear} {company.name} · UEN {company.uen}
          </span>
          <span className="flex items-center gap-[18px]">
            Follow us
            <a href="#" className="text-beige hover:text-white">Facebook</a>
            <a href="#" className="text-beige hover:text-white">Instagram</a>
            <a href="#" className="text-beige hover:text-white">TikTok</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
