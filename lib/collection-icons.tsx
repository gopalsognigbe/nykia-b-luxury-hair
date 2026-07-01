// Utility: Collection icon mapping — lucide-react

import {
  Gem,
  Heart,
  Layers,
  Scissors,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { CollectionIconName } from "@/lib/collections";

const COLLECTION_ICONS: Record<CollectionIconName, LucideIcon> = {
  Layers,
  Gem,
  Scissors,
  Sparkles,
  Heart,
};

export function getCollectionIcon(name: CollectionIconName): LucideIcon {
  return COLLECTION_ICONS[name];
}
