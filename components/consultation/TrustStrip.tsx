// Section: Trust Strip — Consultation Page

import { Container } from "@/components/ui/Container";
import { Clock, Globe, Hand, ShieldCheck, type LucideIcon } from "lucide-react";

interface TrustStripProps {}

interface TrustPoint {
  icon: LucideIcon;
  title: string;
  description: string;
}

const trustPoints: TrustPoint[] = [
  {
    icon: ShieldCheck,
    title: "No-Pressure Consultations",
    description: "We guide, you decide. Always.",
  },
  {
    icon: Clock,
    title: "Response Within 24 Hours",
    description: "Monday – Friday, 9AM – 5PM.",
  },
  {
    icon: Globe,
    title: "Worldwide Shipping",
    description: "US, Canada, UK, Germany, Ghana & more.",
  },
  {
    icon: Hand,
    title: "Handcrafted with Purpose",
    description: "Every piece made with care & precision.",
  },
];

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

interface TrustItemProps {
  point: TrustPoint;
  showBorder: boolean;
}

function TrustItem({ point, showBorder }: TrustItemProps) {
  const Icon = point.icon;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-stack-sm px-stack-sm text-center",
        showBorder && "md:border-r md:border-on-primary/10",
      )}
    >
      <Icon className="size-gutter text-deep-gold" aria-hidden />
      <h3 className="font-body text-label-md uppercase text-on-primary">
        {point.title}
      </h3>
      <p className="font-body text-caption text-on-primary/70">
        {point.description}
      </p>
    </div>
  );
}

export default function TrustStrip(_props: TrustStripProps) {
  return (
    <section className="bg-primary py-stack-md">
      <Container>
        <div className="grid grid-cols-2 gap-stack-lg md:grid-cols-4">
          {trustPoints.map((point, index) => (
            <TrustItem
              key={point.title}
              point={point}
              showBorder={index < trustPoints.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
