import { QRGeneratorView } from "@/components/features/qr-generator-view";
import { Suspense } from "react";

export default function QRGeneratorPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-64">Loading...</div>
      }
    >
      <QRGeneratorView />
    </Suspense>
  );
}
