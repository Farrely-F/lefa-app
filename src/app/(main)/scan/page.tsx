import { ScanView } from "@/components/features/scan-view";
import { Suspense } from "react";

export default function ScanPage() {
  return (
    <Suspense fallback={<div className="h-full w-full bg-black" />}>
      <ScanView />
    </Suspense>
  );
}
