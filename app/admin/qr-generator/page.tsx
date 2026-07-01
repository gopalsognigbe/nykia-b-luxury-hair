import { Suspense } from "react";
import QrGeneratorClient from "./QrGeneratorClient";

export default function QrGeneratorPage() {
  return (
    <Suspense
      fallback={
        <div className="px-margin-mobile py-stack-md font-body text-body-md text-on-surface-variant">
          Loading QR generator…
        </div>
      }
    >
      <QrGeneratorClient />
    </Suspense>
  );
}
