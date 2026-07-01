// Section: Consultation Options — Consultation Page

import Badge from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { Mail, MessageCircle, type LucideIcon } from "lucide-react";

interface ConsultationOptionsProps {}

type OptionVariant = "primary" | "secondary";

interface ConsultationOption {
  icon: LucideIcon;
  badge: string | null;
  title: string;
  description: string;
  cta: string;
  href: string;
  variant: OptionVariant;
  highlighted?: boolean;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const variantClasses: Record<OptionVariant, string> = {
  primary:
    "border-0 bg-primary text-on-primary hover:bg-deep-gold hover:scale-105",
  secondary:
    "border border-primary bg-transparent text-primary hover:bg-surface-container-low",
};

import { buildMailtoUrl, whatsAppUrl } from "@/lib/site-config";

const options: ConsultationOption[] = [
  {
    icon: MessageCircle,
    badge: "FASTEST RESPONSE",
    title: "WhatsApp Consultation",
    description:
      "Chat directly with our team in real time. Share photos, ask questions, and get personalized recommendations — all through WhatsApp. Most inquiries receive a response within a few hours.",
    cta: "Start WhatsApp Chat",
    href: whatsAppUrl("Hi! I'd love to start a consultation for a Nykia B wig."),
    variant: "primary",
    highlighted: true,
  },
  {
    icon: Mail,
    badge: null,
    title: "Email Inquiry",
    description:
      "Prefer to write? Send us your questions, specifications, and preferences by email. Our team will reply with personalized recommendations and all the information you need.",
    cta: "Send an Email",
    href: buildMailtoUrl("Nykia B Luxury Hair — Consultation Inquiry"),
    variant: "secondary",
  },
];

interface OptionCardProps {
  option: ConsultationOption;
}

function OptionCard({ option }: OptionCardProps) {
  const Icon = option.icon;

  return (
    <article
      className={cn(
        "flex flex-col rounded-lg bg-surface-container-lowest p-gutter shadow-ambient md:p-10",
        "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-ambient-hover",
        option.highlighted && "border border-deep-gold/20",
      )}
    >
      {option.badge && <Badge className="mb-stack-sm w-fit">{option.badge}</Badge>}
      <Icon className="size-margin-desktop text-deep-gold" aria-hidden />
      <h3 className="mt-stack-md font-headline text-headline-sm text-primary">
        {option.title}
      </h3>
      <p className="mt-stack-sm flex-1 font-body text-body-md text-on-surface-variant">
        {option.description}
      </p>
      <a
        href={option.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "mt-stack-md inline-flex w-full items-center justify-center rounded font-body transition-all duration-200 ease-out",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
          "gap-stack-sm px-gutter py-stack-sm text-label-md",
          variantClasses[option.variant],
        )}
      >
        {option.cta}
      </a>
    </article>
  );
}

export default function ConsultationOptions(_props: ConsultationOptionsProps) {
  return (
    <Section className="bg-surface-container-low">
      <Container>
        <div className="mb-stack-lg flex flex-col items-center gap-stack-sm text-center">
          <h2 className="font-headline text-headline-md text-primary">
            Choose How You&apos;d Like to Connect
          </h2>
          <p className="max-w-lg font-body text-body-md text-on-surface-variant">
            We&apos;re here however you prefer to communicate.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
          {options.map((option) => (
            <OptionCard key={option.title} option={option} />
          ))}
        </div>

        <p className="mt-stack-lg text-center font-body text-body-md italic text-on-surface-variant">
          Business hours: Monday – Friday, 9:00 AM – 5:00 PM. Response times
          may vary during holidays. We are committed to responding to every
          inquiry as quickly as possible.
        </p>
      </Container>
    </Section>
  );
}
