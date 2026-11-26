/*
 * Homepage content, taken from the "Chuan Hong Seng Selected Design" canvas.
 * Prices are not in the design (it shows S$ 0.00 placeholders), so they stay
 * null here until real product data is connected.
 */

export type CategoryIcon =
  | "sauces"
  | "spices"
  | "dry-goods"
  | "snacks"
  | "sugar"
  | "drinks"
  | "household"
  | "chilli"
  | "pastes"
  | "all";

export type Category = {
  name: string;
  icon: CategoryIcon;
  subs: string[];
};

export const categories: Category[] = [
  { name: "Sauces and pastes", icon: "sauces", subs: ["Oils and vinegar", "Chilli and sambal", "Sauces", "Instant pastes"] },
  { name: "Spices and seasonings", icon: "spices", subs: ["Pepper", "Spices and powders", "Frying flour"] },
  { name: "Noodles and dry goods", icon: "dry-goods", subs: ["Preserved and dried", "Noodles", "Seaweed and kelp", "Beancurd"] },
  { name: "Snacks", icon: "snacks", subs: ["Crackers and rolls", "Nuts and anchovies", "Cookies and biscuits", "Fish skin"] },
  { name: "Sugar and sweets", icon: "sugar", subs: ["Preserved sweets", "Sugar"] },
  { name: "Drinks and tea", icon: "drinks", subs: ["Drinks", "Tea"] },
  { name: "Household", icon: "household", subs: ["Personal care", "Home"] },
];

export const featuredCategories = [
  { name: "Sauces and pastes", tag: "40 PRODUCTS", img: "/images/home/category-sauces.jpg", chips: ["Chilli and sambal", "Instant pastes", "Sauces"] },
  { name: "Snacks", tag: "65 PRODUCTS", img: "/images/home/category-snacks.jpg", chips: ["Fish skin", "Spring rolls", "Cookies"] },
];

export const iconCategories: { name: string; icon: CategoryIcon }[] = [
  { name: "Spices and seasonings", icon: "spices" },
  { name: "Noodles and dry goods", icon: "dry-goods" },
  { name: "Sugar and sweets", icon: "sugar" },
  { name: "Drinks and tea", icon: "drinks" },
  { name: "Household", icon: "household" },
  { name: "Chilli and sambal", icon: "chilli" },
  { name: "Instant pastes", icon: "pastes" },
  { name: "All categories", icon: "all" },
];

export type Brand = { name: string; logo: string };

const brand = (name: string, file: string, ext = "png"): Brand => ({
  name,
  logo: `/images/brands/${file}.${ext}`,
});

export const ownBrands: Brand[] = [
  brand("Nonya Empire", "nonya-empire"),
  brand("Chuan Heng Bee", "chuan-heng-bee"),
  brand("Jewon", "jewon"),
  brand("Twenty One", "twenty-one"),
  brand("Tian Ta", "tian-ta"),
  brand("Jecare", "jecare"),
];

export const brandMenu = {
  partners: ["Song Fa", "Madam Kwan's", "Bohyang Tea", "House of Yi", "Songheng"],
  origins: ["Malaysia", "Thailand", "Vietnam", "South Korea", "China"],
};

export const allBrands: Brand[] = [
  ...ownBrands,
  brand("Song Fa", "song-fa"),
  brand("Madam Kwan's", "madam-kwans"),
  brand("Bohyang Tea", "bohyang-tea"),
  brand("House of Yi", "house-of-yi"),
  brand("Songheng", "songheng"),
  brand("Nong Geng Ji", "nong-geng-ji"),
  brand("Hexa", "hexa"),
  brand("Mama Vege", "mama-vege"),
  brand("Snackiss", "snackiss"),
];

export const heroSlides = [
  {
    img: "/images/home/hero-chilli.jpg",
    pos: "72% 50%",
    bg: "238, 238, 236",
    eyebrow: "EXCLUSIVE · NONG GENG JI",
    title: "Hunan chilli",
    accent: "sauces",
    sub: "Garlic and ginger, preserved vegetable and roasted fish. Three flavours from Nong Geng Ji.",
    cta: "Shop chilli sauces",
    href: "/products/nong-geng-ji-garlic-ginger-chilli",
  },
  {
    img: "/images/home/hero-bak-kut-teh.jpg",
    pos: "75% 50%",
    bg: "246, 226, 198",
    eyebrow: "BEST SELLER · SONG FA",
    title: "Bak kut teh",
    accent: "spice packs",
    sub: "The spice pack behind Singapore's favourite peppery soup. In boxes for home and strips for hawkers.",
    cta: "Shop Song Fa",
    href: "/brands/song-fa",
  },
  {
    img: "/images/home/hero-sauces.jpg",
    pos: "78% 50%",
    bg: "242, 232, 214",
    eyebrow: "TASTE OF ASIA",
    title: "Sauces and pastes",
    accent: "from across Asia",
    sub: "Chilli oils, sambal, shallot oil and spice packs, all in one place.",
    cta: "Browse sauces",
    href: "/categories/sauces-and-pastes",
  },
];

export type Product = {
  id: string;
  brand: string;
  name: string;
  size: string;
  origin: string;
  img: string;
  badge?: string;
  badgeTone?: "sale" | "new" | "rank";
  price: number | null;
  was?: number | null;
};

const p = (
  id: string,
  brand: string,
  name: string,
  size: string,
  origin: string,
  img: string,
  badge?: string,
  badgeTone?: Product["badgeTone"],
): Product => ({
  id,
  brand,
  name,
  size,
  origin,
  img: `/images/products/${img}.jpg`,
  badge,
  badgeTone,
  price: null,
  was: null,
});

export const todaysSpecial = {
  product: p("ngj-garlic-special", "Nong Geng Ji", "Garlic and ginger chopped chilli", "Jar", "China", "ngj-garlic"),
  saving: "Save 35%",
  claimed: 72, // % of today's stock sold at this price
};

export const flashSale = [
  { ...p("f1", "Chuan Heng Bee", "Chuan Heng Bee less salt beancurd skin", "40 g pack", "Singapore", "chb-beancurd"), badge: "-40%", sold: 78 },
  { ...p("f2", "Chuan Heng Bee", "Chuan Heng Bee Wild Seaweed", "Pack", "Singapore", "chb-seaweed"), badge: "-30%", sold: 55 },
  { ...p("f3", "Nong Geng Ji", "Nong Geng Ji Wuchang Fragrant Rice", "Pack", "China", "ngj-rice"), badge: "-25%", sold: 64 },
  { ...p("f4", "Nonya Empire", "Nonya Empire Garlic Oil", "Bottle", "Singapore", "nonya-garlic-oil"), badge: "-20%", sold: 41 },
];

export const productRails = [
  {
    eyebrow: "EVERYDAY LOW PRICES",
    title: "Good",
    accent: "deals",
    href: "/deals",
    items: [
      p("r1", "Song Fa", "Bak Kut Teh Spice Pack", "30 g pack", "Singapore", "song-fa-bak-kut-teh", "-15%", "sale"),
      p("r2", "Nonya Empire", "Mini Dried Shrimp Spring Rolls", "550 g pack", "Singapore", "nonya-spring-rolls", "-20%", "sale"),
      p("r3", "Chuan Heng Bee", "Less salt beancurd skin", "40 g pack", "Singapore", "chb-beancurd", "-10%", "sale"),
      p("r4", "Jewon", "Korean Honey Citron Tea", "1 kg jar", "South Korea", "jewon-citron", "-12%", "sale"),
      p("r5", "Nong Geng Ji", "Roasted fish chilli oil", "Jar", "China", "ngj-fish", "-18%", "sale"),
    ],
  },
  {
    eyebrow: "JUST LANDED",
    title: "New",
    accent: "arrivals",
    href: "/new-arrivals",
    items: [
      p("n1", "OYU", "Salted Egg Fish Skin", "70 g pack", "Singapore", "oyu-salted-egg", "New", "new"),
      p("n2", "Hexa", "4-in-1 Italian Herb Seasoning", "24 g jar", "Singapore", "hexa-italian", "New", "new"),
      p("n3", "OYU", "Tom yum kung fish skin", "Pack", "Singapore", "oyu-tom-yum", "New", "new"),
      p("n4", "Nonya Empire", "Shallot Oil", "200 g jar", "Singapore", "nonya-shallot-oil", "New", "new"),
      p("n5", "Nong Geng Ji", "Preserved vegetable chilli oil", "Jar", "China", "ngj-preserved", "New", "new"),
    ],
  },
  {
    eyebrow: "WHAT SINGAPORE IS BUYING",
    title: "Best",
    accent: "sellers",
    href: "/best-sellers",
    items: [
      p("b1", "Nong Geng Ji", "Garlic and ginger chopped chilli", "Jar", "China", "ngj-garlic", "No. 1", "rank"),
      p("b2", "Song Fa", "Braised Pork Spice Pack", "25 g pack", "Singapore", "song-fa-braised-pork", "No. 2", "rank"),
      p("b3", "Chuan Heng Bee", "Sweet potato noodles, broad", "Pack", "Singapore", "chb-noodle", "No. 3", "rank"),
      p("b4", "Nonya Empire", "Premium White Pepper Powder", "80 g bottle", "Singapore", "nonya-white-pepper", "No. 4", "rank"),
      p("b5", "Chuan Heng Bee", "Preserved minced radish", "Pack", "Singapore", "chb-radish", "No. 5", "rank"),
    ],
  },
];

export const bundles = [
  {
    id: "bundle-hunan",
    title: "Hunan chilli trio",
    desc: "All three Nong Geng Ji chilli sauces.",
    tag: "Bundle",
    bg: "#F6F1E7",
    items: ["ngj-garlic", "ngj-preserved", "ngj-fish"],
  },
  {
    id: "bundle-nonya",
    title: "Buy 3, get 1 free",
    desc: "Mix any Nonya Empire oil or pepper.",
    tag: "3 + 1",
    bg: "#EFE6D4",
    items: ["nonya-shallot-oil", "nonya-garlic-oil", "nonya-white-pepper"],
  },
  {
    id: "bundle-hexa",
    title: "Hexa seasoning trio",
    desc: "Italian herb, English and BBQ steak.",
    tag: "Bundle",
    bg: "#F3E9E4",
    items: ["hexa-italian", "hexa-english", "hexa-bbq"],
  },
].map((b) => ({ ...b, items: b.items.map((i) => `/images/products/${i}.jpg`) }));

export const searchTrending = ["sambal", "kaya", "bak kut teh", "love letters"];

export const company = {
  name: "Chuan Hong Seng Pte. Ltd.",
  uen: "201712397N",
  address: ["48 Toh Guan Road East, #08-142", "Enterprise Hub, Singapore 608586"],
  email: "admin@chuangrp.com",
  hours: "Mon to Fri, 9am to 6pm · Sat, 9am to 1pm",
  since: 1976,
  // Static so the page can be prerendered; bump each year.
  copyrightYear: 2026,
};

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
