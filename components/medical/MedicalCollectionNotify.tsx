// Section: Medical Collection Notify — Medical Collection Page

"use client";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { FormEvent } from "react";
import { useState } from "react";

interface MedicalCollectionNotifyProps {}

export default function MedicalCollectionNotify(
  _props: MedicalCollectionNotifyProps,
) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="mx-auto max-w-md rounded-lg border border-surface-variant bg-surface-container-lowest p-gutter text-center shadow-ambient">
      <h2 className="mb-stack-sm font-headline text-headline-sm text-primary">
        Be the first to know when this collection launches.
      </h2>
      {submitted ? (
        <p className="font-body text-body-md text-on-surface">
          Thank you. We&apos;ll notify you when the Medical Wig Collection
          becomes available.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-stack-sm text-left"
        >
          <Input
            label="Email Address"
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
          <Button type="submit" fullWidth>
            Notify Me
          </Button>
        </form>
      )}
    </section>
  );
}
