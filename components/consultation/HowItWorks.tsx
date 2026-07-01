// Section: How It Works — Consultation Page

import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import {
  MessageCircle,
  Package,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

interface HowItWorksProps {}

interface Step {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Tell Us About You",
    description:
      "Reach out via WhatsApp or fill in our custom wig request form below. Share your style preferences, desired length, texture, color, and budget — as much or as little as you'd like.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "We Find Your Match",
    description:
      "Our team reviews your request and personally recommends the pieces that best match your needs, lifestyle, and budget. No generic suggestions — every recommendation is tailored to you.",
  },
  {
    number: "03",
    icon: Package,
    title: "Your Wig Ships to You",
    description:
      "Once you've chosen your perfect piece, we carefully inspect, package, and ship your handcrafted wig directly to your door — wherever you are in the world.",
  },
];

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

interface StepCardProps {
  step: Step;
}

function StepCard({ step }: StepCardProps) {
  const Icon = step.icon;

  return (
    <article
      className={cn(
        "relative rounded-lg border-t-2 border-deep-gold bg-surface-container-lowest p-gutter shadow-ambient",
        "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-ambient-hover",
      )}
    >
      <span
        className="font-headline text-display-lg text-outline-variant opacity-30"
        aria-hidden
      >
        {step.number}
      </span>
      <Icon className="mb-stack-sm mt-stack-sm size-gutter text-deep-gold" aria-hidden />
      <h3 className="mb-stack-sm font-headline text-headline-sm text-primary">
        {step.title}
      </h3>
      <p className="font-body text-body-md text-on-surface-variant">
        {step.description}
      </p>
    </article>
  );
}

export default function HowItWorks(_props: HowItWorksProps) {
  return (
    <Section className="bg-surface-container-low">
      <Container>
        <div className="mb-stack-lg flex flex-col items-center gap-stack-sm text-center">
          <span className="font-body text-label-md uppercase text-deep-gold">
            The Process
          </span>
          <h2 className="font-headline text-headline-md text-primary">
            Simple. Personal. Seamless.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {steps.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
