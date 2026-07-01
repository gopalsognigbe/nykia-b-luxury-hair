"use client";

import { Button } from "@/components/ui/Button";
import { buildInventoryQrUrl } from "@/lib/admin-auth";
import { wigInventory } from "@/lib/admin/inventory";
import QRCode from "qrcode";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function QrGeneratorClient() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("wigId") ?? "";
  const [wigId, setWigId] = useState(initialId);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const encodedUrl = useMemo(() => {
    if (!wigId.trim()) {
      return null;
    }
    return buildInventoryQrUrl(wigId.trim());
  }, [wigId]);

  useEffect(() => {
    setWigId(initialId);
  }, [initialId]);

  useEffect(() => {
    if (!encodedUrl) {
      setQrDataUrl(null);
      return;
    }

    let cancelled = false;
    QRCode.toDataURL(encodedUrl, {
      margin: 2,
      width: 280,
      color: {
        dark: "#1d1b19",
        light: "#ffffff",
      },
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Unable to generate QR code. Please try again.");
          setQrDataUrl(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [encodedUrl]);

  function handleDownload() {
    if (!qrDataUrl || !wigId.trim()) {
      return;
    }
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `${wigId.trim()}-qr.png`;
    link.click();
  }

  return (
    <div className="px-margin-mobile py-stack-md lg:px-gutter lg:py-stack-lg">
      <div className="mb-stack-md">
        <p className="font-body text-label-md uppercase text-on-surface-variant">
          Tools
        </p>
        <h1 className="font-headline text-headline-md text-primary">
          QR Generator
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-stack-lg lg:grid-cols-2">
        <div className="rounded-lg border border-surface-variant bg-surface-container-lowest p-gutter shadow-ambient">
          <form
            className="flex flex-col gap-stack-md"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="flex flex-col gap-stack-sm">
              <label
                htmlFor="wigId"
                className="font-body text-label-md uppercase text-on-surface"
              >
                Wig ID
              </label>
              <input
                id="wigId"
                list="wig-id-options"
                value={wigId}
                onChange={(event) => setWigId(event.target.value)}
                placeholder="e.g. NB-001"
                className="w-full border-0 border-b border-secondary-container bg-transparent py-stack-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-deep-gold focus:outline-none"
              />
              <datalist id="wig-id-options">
                {wigInventory.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.styleName}
                  </option>
                ))}
              </datalist>
            </div>

            {encodedUrl && (
              <p className="break-all font-body text-caption text-on-surface-variant">
                Encodes: {encodedUrl}
              </p>
            )}

            <Button type="button" disabled={!wigId.trim()}>
              Generate QR Code
            </Button>
          </form>
        </div>

        <div className="flex flex-col items-center justify-center rounded-lg border border-surface-variant bg-surface-container-lowest p-gutter shadow-ambient">
          {error && (
            <p className="font-body text-body-md text-error">{error}</p>
          )}
          {!error && !qrDataUrl && (
            <p className="text-center font-body text-body-md text-on-surface-variant">
              Select or enter a wig ID to generate a scannable QR code.
            </p>
          )}
          {qrDataUrl && (
            <div className="flex flex-col items-center gap-stack-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrDataUrl}
                alt={`QR code for ${wigId}`}
                className="rounded border border-surface-variant bg-pure-white p-stack-sm"
              />
              <Button type="button" onClick={handleDownload}>
                Download PNG
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
