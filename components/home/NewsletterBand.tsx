// Section: Newsletter Band — Home Page

"use client";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Input from "@/components/ui/Input";
import Section from "@/components/ui/Section";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import type { FormEvent } from "react";

interface NewsletterBandProps {}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

import { whatsAppUrl } from "@/lib/site-config";

export default function NewsletterBand(_props: NewsletterBandProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <Section className="bg-primary text-on-primary">
      <Container>
        <div className="grid grid-cols-1 items-center gap-stack-lg lg:grid-cols-2">
          <div className="flex flex-col gap-stack-md">
            <h2 className="font-headline text-headline-md text-on-primary md:text-headline-lg">
              Join the Insider List
            </h2>
            <p className="max-w-md font-body text-body-md text-on-primary/80">
              Early access to new collections, care tips, and exclusive offers —
              delivered with the same care we put into every piece.
            </p>
            <a
              href={whatsAppUrl("Hi! I'd like to join the Nykia B insider list.")}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex w-fit items-center gap-stack-sm font-body text-label-md uppercase text-on-primary",
                "underline decoration-on-primary/60 underline-offset-4 transition-colors",
                "hover:text-deep-gold hover:decoration-deep-gold",
              )}
            >
              <MessageCircle className="size-gutter" aria-hidden />
              Prefer to chat? Consult via WhatsApp
            </a>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-stack-sm">
            <Input
              label="Email Address"
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              wrapperClassName="[&_label]:text-on-primary [&_input]:border-on-primary/40 [&_input]:text-on-primary [&_input]:placeholder:text-on-primary/50 [&_input]:focus:border-deep-gold"
            />
            <Button
              type="submit"
              className="border-0 bg-on-primary text-primary hover:bg-deep-gold hover:text-on-primary"
              fullWidth
            >
              Subscribe
            </Button>
          </form>
        </div>
      </Container>
    </Section>
  );
}
