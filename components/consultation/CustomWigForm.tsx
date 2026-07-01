// Section: Custom Wig Request Form — Consultation Page

"use client";

import Button from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import Input from "@/components/ui/Input";
import Section from "@/components/ui/Section";
import Select from "@/components/ui/Select";
import { CheckCircle, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { FormEvent } from "react";
import { useId, useState } from "react";

interface CustomWigFormProps {}

type FormStatus = "idle" | "submitted";

interface FormData {
  fullName: string;
  email: string;
  country: string;
  phone: string;
  length: string;
  texture: string;
  laceType: string;
  density: string;
  color: string;
  budget: string;
  notes: string;
}

const initialFormData: FormData = {
  fullName: "",
  email: "",
  country: "",
  phone: "",
  length: "",
  texture: "",
  laceType: "",
  density: "",
  color: "",
  budget: "",
  notes: "",
};

const lengthOptions = [
  '10" (Short)',
  '12" (Bob)',
  '16"',
  '18"',
  '20"',
  '22"',
  '24"',
  '26"',
  '28"',
  '30" (Extra Long)',
  '30"+ (Custom)',
];

const textureOptions = [
  "Bone Straight",
  "Body Wave",
  "Deep Wave",
  "Loose Wave",
  "Curly",
  "Kinky Curly",
  "Not Sure — Advise Me",
];

const laceTypeOptions = [
  "HD Invisible Lace (Most Natural)",
  "Transparent Lace",
  "Regular Lace",
  "Not Sure — Advise Me",
];

const densityOptions = [
  "150% (Natural)",
  "180% (Full)",
  "200% (Extra Full)",
  "Not Sure — Advise Me",
];

const budgetOptions = [
  "$200 – $350",
  "$350 – $500",
  "$500 – $800",
  "$800+",
  "Custom — Let's Discuss",
];

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

import { whatsAppUrl } from "@/lib/site-config";

function buildWhatsAppMessage(data: FormData): string {
  return (
    `Hi Nykia B Team! I'd like to request a custom wig.\n\n` +
    `Name: ${data.fullName}\n` +
    `Email: ${data.email}\n` +
    `Country: ${data.country}\n` +
    `Phone: ${data.phone || "Not provided"}\n` +
    `Length: ${data.length}\n` +
    `Texture: ${data.texture}\n` +
    `Lace Type: ${data.laceType}\n` +
    `Density: ${data.density || "Not specified"}\n` +
    `Color: ${data.color || "Not specified"}\n` +
    `Budget: ${data.budget || "Not specified"}\n` +
    `Notes: ${data.notes || "None"}`
  );
}

export default function CustomWigForm(_props: CustomWigFormProps) {
  const notesId = useId();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [status, setStatus] = useState<FormStatus>("idle");

  function updateField<K extends keyof FormData>(key: K, value: FormData[K]) {
    setFormData((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = buildWhatsAppMessage(formData);
    window.open(whatsAppUrl(message), "_blank", "noopener,noreferrer");
    setStatus("submitted");
  }

  return (
    <Section className="bg-surface">
      <Container>
        <div className="mx-auto mb-stack-lg max-w-2xl text-center">
          <span className="mb-stack-sm block font-body text-label-md uppercase text-deep-gold">
            Made to Order
          </span>
          <h2 className="mb-stack-sm font-headline text-headline-md text-primary">
            Request a Custom Wig
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Fill in your specifications below and our team will reach out with a
            personalized quote and production timeline. Every detail is tailored
            to you.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          {status === "submitted" ? (
            <div className="flex flex-col items-center gap-stack-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter text-center shadow-ambient">
              <CheckCircle
                className="size-margin-desktop text-deep-gold"
                aria-hidden
              />
              <h3 className="font-headline text-headline-sm text-primary">
                Request Received!
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Thank you! Your custom wig specifications have been sent to our
                team via WhatsApp. We&apos;ll review your request and reach out
                shortly with a personalized quote.
              </p>
              <Link href="/shop">
                <Button variant="primary">Browse the Collection</Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-stack-md">
              <div className="grid grid-cols-1 gap-x-gutter gap-y-stack-md md:grid-cols-2">
                <Input
                  label="Full Name"
                  name="fullName"
                  required
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(event) => updateField("email", event.target.value)}
                />
                <Input
                  label="Country"
                  name="country"
                  required
                  placeholder="Where should we ship?"
                  value={formData.country}
                  onChange={(event) =>
                    updateField("country", event.target.value)
                  }
                />
                <Input
                  label="Phone / WhatsApp (optional)"
                  name="phone"
                  type="tel"
                  placeholder="+1 000 000 0000"
                  value={formData.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                />
                <Select
                  label="Desired Length"
                  name="length"
                  required
                  options={lengthOptions}
                  value={formData.length}
                  onChange={(event) =>
                    updateField("length", event.target.value)
                  }
                />
                <Select
                  label="Hair Texture"
                  name="texture"
                  required
                  options={textureOptions}
                  value={formData.texture}
                  onChange={(event) =>
                    updateField("texture", event.target.value)
                  }
                />
                <Select
                  label="Lace Type"
                  name="laceType"
                  required
                  options={laceTypeOptions}
                  value={formData.laceType}
                  onChange={(event) =>
                    updateField("laceType", event.target.value)
                  }
                />
                <Select
                  label="Density"
                  name="density"
                  options={densityOptions}
                  placeholderOption="Optional"
                  value={formData.density}
                  onChange={(event) =>
                    updateField("density", event.target.value)
                  }
                />
                <Input
                  label="Color"
                  name="color"
                  placeholder="e.g. Natural Black, Honey Blonde..."
                  value={formData.color}
                  onChange={(event) => updateField("color", event.target.value)}
                />
                <Select
                  label="Budget Range"
                  name="budget"
                  options={budgetOptions}
                  placeholderOption="Optional"
                  value={formData.budget}
                  onChange={(event) =>
                    updateField("budget", event.target.value)
                  }
                />
                <div className="flex flex-col gap-stack-sm md:col-span-2">
                  <label
                    htmlFor={notesId}
                    className="font-body text-label-md uppercase text-on-surface"
                  >
                    Additional Notes
                  </label>
                  <textarea
                    id={notesId}
                    name="notes"
                    rows={5}
                    placeholder="Any other details, special requests, or questions for our team..."
                    value={formData.notes}
                    onChange={(event) =>
                      updateField("notes", event.target.value)
                    }
                    className={cn(
                      "w-full resize-y border-0 border-b border-secondary-container bg-transparent",
                      "py-stack-sm font-body text-body-md text-on-surface",
                      "placeholder:text-on-surface-variant",
                      "transition-colors duration-200 ease-out",
                      "focus:border-deep-gold focus:outline-none",
                    )}
                  />
                </div>
              </div>

              <Button type="submit" size="lg" fullWidth icon={<MessageCircle className="size-gutter" />}>
                Send My Request via WhatsApp
              </Button>

              <p className="text-center font-body text-caption text-on-surface-variant">
                By submitting this form, you agree that your information will be
                used to process your wig consultation request. See our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-primary underline decoration-primary underline-offset-4 transition-colors hover:text-deep-gold"
                >
                  Privacy Policy
                </Link>{" "}
                for details.
              </p>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}
