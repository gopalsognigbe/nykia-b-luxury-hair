// Section: Brand Values — Home Page

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import {
  Gem,
  Hand,
  HeartHandshake,
  ShieldCheck,
  Tag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ValuesStripProps {}

const BRAND_VALUES: { icon: LucideIcon; title: string }[] = [
  { icon: Gem, title: "Quality First" },
  { icon: ShieldCheck, title: "Integrity" },
  { icon: Tag, title: "Fair & Honest Pricing" },
  { icon: Hand, title: "Handcrafted Excellence" },
  { icon: HeartHandshake, title: "Customer Confidence" },
];

export default function ValuesStrip(_props: ValuesStripProps) {
  return (
    <Section className="border-y border-surface-variant bg-surface-container-lowest">
      <Container>
        <ul className="grid grid-cols-2 gap-gutter md:grid-cols-5">
          {BRAND_VALUES.map(({ icon: Icon, title }) => (
            <li
              key={title}
              className="flex flex-col items-center gap-stack-sm text-center"
            >
              <div className="flex size-margin-desktop items-center justify-center rounded-full bg-inverse-on-surface text-primary">
                <Icon className="size-gutter" aria-hidden />
              </div>
              <span className="font-body text-label-md uppercase text-primary">
                {title}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
