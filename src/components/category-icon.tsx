import {
  CakeSlice,
  Cookie,
  CupSoda,
  Flame,
  LayoutGrid,
  Soup,
  Sprout,
  SprayCan,
  Wheat,
  type LucideProps,
} from "lucide-react";
import type { CategoryIcon as IconName } from "@/lib/home-data";

const icons = {
  sauces: Flame,
  chilli: Flame,
  spices: Sprout,
  "dry-goods": Wheat,
  snacks: Cookie,
  sugar: CakeSlice,
  drinks: CupSoda,
  household: SprayCan,
  pastes: Soup,
  all: LayoutGrid,
} satisfies Record<IconName, React.ComponentType<LucideProps>>;

export function CategoryIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden {...props} />;
}
