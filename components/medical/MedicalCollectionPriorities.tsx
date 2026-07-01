// Section: Medical Collection Priorities — Medical Collection Page

import {
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface MedicalCollectionPrioritiesProps {}

const PRIORITIES: { icon: LucideIcon; title: string }[] = [
  { icon: HeartHandshake, title: "Comfort for sensitive scalps" },
  { icon: Sparkles, title: "Natural appearance" },
  { icon: Leaf, title: "Premium-quality materials" },
  { icon: ShieldCheck, title: "Secure and comfortable fit" },
  { icon: UserCheck, title: "Personalized customer support" },
];

export default function MedicalCollectionPriorities(
  _props: MedicalCollectionPrioritiesProps,
) {
  return (
    <section className="mb-stack-lg rounded-lg bg-surface-container-low p-gutter">
      <h2 className="mb-stack-md font-headline text-headline-sm text-primary">
        The collection will feature carefully designed options that prioritize:
      </h2>
      <ul className="grid grid-cols-1 gap-stack-sm sm:grid-cols-2">
        {PRIORITIES.map(({ icon: Icon, title }) => (
          <li
            key={title}
            className="flex items-start gap-stack-sm rounded-lg bg-surface-container-lowest p-stack-sm"
          >
            <div className="flex size-margin-desktop shrink-0 items-center justify-center rounded-full bg-soft-gold text-tertiary">
              <Icon className="size-gutter" aria-hidden />
            </div>
            <span className="pt-stack-sm font-body text-body-md text-on-surface">
              {title}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
