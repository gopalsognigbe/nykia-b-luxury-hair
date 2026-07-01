// Section: Contact Form — Contact Page

"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { FormEvent } from "react";
import { useState } from "react";

interface ContactFormSectionProps {}

export default function ContactFormSection(_props: ContactFormSectionProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-surface-variant bg-surface-container-lowest p-gutter shadow-ambient">
        <h2 className="mb-stack-sm font-headline text-headline-sm text-primary">
          Thank you for reaching out
        </h2>
        <p className="font-body text-body-md leading-relaxed text-on-surface">
          We&apos;ve received your message and will respond as quickly as
          possible during business hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-surface-variant bg-surface-container-lowest p-gutter shadow-ambient"
    >
      <h2 className="mb-stack-md font-headline text-headline-sm text-primary">
        Send Us a Message
      </h2>
      <div className="flex flex-col gap-stack-md">
        <Input label="Name" name="name" required autoComplete="name" />
        <Input
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Input
          label="Order Number (Optional)"
          name="orderNumber"
          autoComplete="off"
        />
        <div className="flex flex-col gap-stack-sm">
          <label
            htmlFor="contact-message"
            className="font-body text-label-md uppercase text-on-surface"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={6}
            placeholder="How can we help you?"
            className="w-full resize-y rounded border border-outline-variant bg-surface px-stack-sm py-stack-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-deep-gold focus:outline-none"
          />
        </div>
        <Button type="submit" size="lg" fullWidth>
          Send Message
        </Button>
      </div>
    </form>
  );
}
