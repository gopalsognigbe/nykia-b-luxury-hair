"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useEffect, useState } from "react";

// TODO: Wire to a real settings store / database when admin backend is available.

const STORAGE_KEY = "nykia-admin-settings";

interface AdminSettings {
  storeName: string;
  supportEmail: string;
  whatsappNumber: string;
}

const DEFAULT_SETTINGS: AdminSettings = {
  storeName: "Nykia B Luxury Hair",
  supportEmail: "support@nykiabluxuryhair.com",
  whatsappNumber: "",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<AdminSettings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
      }
    } catch {
      // ignore invalid stored settings
    }
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="px-margin-mobile py-stack-md lg:px-gutter lg:py-stack-lg">
      <div className="mb-stack-md">
        <p className="font-body text-label-md uppercase text-on-surface-variant">
          Configuration
        </p>
        <h1 className="font-headline text-headline-md text-primary">Settings</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl rounded-lg border border-surface-variant bg-surface-container-lowest p-gutter shadow-ambient"
      >
        <div className="flex flex-col gap-stack-md">
          <Input
            label="Store Name"
            name="storeName"
            value={settings.storeName}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                storeName: event.target.value,
              }))
            }
          />
          <Input
            label="Support Email"
            name="supportEmail"
            type="email"
            value={settings.supportEmail}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                supportEmail: event.target.value,
              }))
            }
          />
          <Input
            label="WhatsApp Number"
            name="whatsappNumber"
            value={settings.whatsappNumber}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                whatsappNumber: event.target.value,
              }))
            }
            placeholder="+1 555 000 0000"
          />
          <Button type="submit">Save Settings</Button>
          {saved && (
            <p className="font-body text-body-md text-deep-gold" role="status">
              Settings saved locally.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
