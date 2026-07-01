"use client";

import { BrandWordmarkStatic } from "@/components/ui/BrandWordmark";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginAdmin } from "@/app/admin/actions";
import { useActionState } from "react";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAdmin, undefined);

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-margin-mobile">
      <div className="w-full max-w-md rounded-lg border border-surface-variant bg-surface-container-lowest p-gutter shadow-ambient">
        <div className="mb-stack-md text-center">
          <p className="mb-unit font-body text-label-md uppercase text-deep-gold">
            Admin
          </p>
          <BrandWordmarkStatic className="text-headline-md" />
          <p className="mt-stack-sm font-body text-body-md text-on-surface-variant">
            Enter the admin password to continue.
          </p>
        </div>

        <form action={formAction} className="flex flex-col gap-stack-md">
          <Input
            label="Password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
          />
          {state?.error && (
            <p className="font-body text-body-md text-error" role="alert">
              {state.error}
            </p>
          )}
          <Button type="submit" fullWidth disabled={pending}>
            {pending ? "Signing in…" : "Sign In"}
          </Button>
        </form>

        <p className="mt-stack-md font-body text-caption text-on-surface-variant">
          Launch-only auth: single shared password via{" "}
          <code className="text-primary">ADMIN_PASSWORD</code>. Not
          production-grade.
        </p>
      </div>
    </div>
  );
}
