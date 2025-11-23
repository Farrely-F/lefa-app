"use client";
import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { QrCode, ScanLine } from "lucide-react";
import { useState } from "react";

export default function ScanPage() {
  const [scanning, setScanning] = useState(true);

  return (
    <PageTransition className="flex flex-col h-full p-6">
      <header className="mb-6 text-center">
        <h1 className="font-black text-2xl text-ink">Scan QR Code</h1>
        <p className="text-gray-400 font-bold">
          Find a Lefa QR spot to earn rewards!
        </p>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        <div className="relative w-64 h-64 bg-black/5 rounded-3xl flex items-center justify-center overflow-hidden border-4 border-dashed border-gray-300">
          {scanning ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand/20 to-transparent animate-scan" />
              <ScanLine className="text-brand w-12 h-12 animate-pulse" />
              <p className="absolute bottom-4 text-xs font-bold text-gray-400">
                Searching for QR...
              </p>
            </>
          ) : (
            <QrCode className="text-gray-300 w-24 h-24" />
          )}
        </div>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          <Button
            variant={scanning ? "destructive" : "default"}
            onClick={() => setScanning(!scanning)}
            className="w-full"
          >
            {scanning ? "Stop Scanning" : "Start Camera"}
          </Button>
          <p className="text-center text-xs text-gray-400 font-medium">
            Ensure you are close to the QR code and have good lighting.
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
