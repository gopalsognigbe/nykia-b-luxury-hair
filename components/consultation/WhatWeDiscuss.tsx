// Section: What We Discuss — Consultation Page

import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Section from "@/components/ui/Section";
import {
  Eye,
  Heart,
  Palette,
  Ruler,
  Scissors,
  Tag,
  type LucideIcon,
} from "lucide-react";

interface WhatWeDiscussProps {}

const ARTISAN_IMAGE = "/images/brand/quality-inspection.jpg";
const ARTISAN_ALT =
  "Nykia B artisan inspecting a handcrafted wig for quality";

interface Topic {
  icon: LucideIcon;
  title: string;
  description: string;
}

const topics: Topic[] = [
  {
    icon: Ruler,
    title: "Length & Texture",
    description:
      'From a sleek 12" bob to a dramatic 30" straight — we help you find what suits your lifestyle.',
  },
  {
    icon: Eye,
    title: "Lace Type & Hairline",
    description:
      "HD invisible lace, transparent lace, or pre-plucked options — we explain the difference clearly.",
  },
  {
    icon: Palette,
    title: "Color & Density",
    description:
      "Natural black, honey blonde, chocolate brown — and density levels from 150% to 200%.",
  },
  {
    icon: Tag,
    title: "Budget & Timeline",
    description:
      "We work with your budget to find the best quality option available, with no hidden surprises.",
  },
  {
    icon: Scissors,
    title: "Custom vs Ready-to-Wear",
    description:
      "Not sure if you need a bespoke unit or a ready-made piece? We'll help you decide.",
  },
  {
    icon: Heart,
    title: "Care for Your Lifestyle",
    description:
      "We recommend the right care routine so your wig stays beautiful for as long as possible.",
  },
];

interface TopicItemProps {
  topic: Topic;
  showDivider: boolean;
}

function TopicItem({ topic, showDivider }: TopicItemProps) {
  const Icon = topic.icon;

  return (
    <div
      className={
        showDivider ? "border-b border-outline-variant pb-stack-md" : undefined
      }
    >
      <div className="flex gap-stack-sm">
        <div
          className="flex size-gutter shrink-0 items-center justify-center rounded bg-soft-gold text-tertiary"
          aria-hidden
        >
          <Icon className="size-stack-sm" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="mb-unit font-body text-label-md uppercase text-primary">
            {topic.title}
          </h3>
          <p className="font-body text-body-md text-on-surface-variant">
            {topic.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function WhatWeDiscuss(_props: WhatWeDiscussProps) {
  return (
    <Section className="bg-surface">
      <Container>
        <div className="grid grid-cols-1 items-start gap-stack-lg lg:grid-cols-2">
          <div className="flex flex-col gap-stack-md">
            <span className="font-body text-label-md uppercase text-deep-gold">
              What to Expect
            </span>
            <h2 className="font-headline text-headline-md text-primary">
              We&apos;ll Guide You Through Every Detail
            </h2>
            <p className="mb-stack-md font-body text-body-md text-on-surface-variant">
              No question is too small. Our consultation covers everything you
              need to make a confident, informed decision.
            </p>

            <div className="flex flex-col gap-stack-md">
              {topics.map((topic, index) => (
                <TopicItem
                  key={topic.title}
                  topic={topic}
                  showDivider={index < topics.length - 1}
                />
              ))}
            </div>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary-container">
            <Image
              src={ARTISAN_IMAGE}
              alt={ARTISAN_ALT}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
