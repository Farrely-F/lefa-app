"use client";
import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { ScanLine } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function ScanPage() {
  const [isScanning, setIsScanning] = useState(true);

  return (
    <PageTransition className="flex flex-col h-full p-6">
      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-8">
        <div className="relative">
          <div className="w-64 h-64 border-4 border-white/20 rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-black/20" />

            {/* Scanning Animation */}
            {isScanning && (
              <div className="absolute inset-0 z-10">
                <div className="w-full h-1 bg-brand shadow-[0_0_20px_rgba(88,167,0,0.8)] animate-[scan_2s_ease-in-out_infinite]" />
              </div>
            )}

            <ScanLine
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/50 w-32 h-32"
              strokeWidth={1}
            />
          </div>

          {/* Corner Markers */}
          <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-brand rounded-tl-xl" />
          <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-brand rounded-tr-xl" />
          <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-brand rounded-bl-xl" />
          <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-brand rounded-br-xl" />
        </div>

        <div className="text-center space-y-2">
          <h2 className="text-white font-black text-2xl">Scan QR Code</h2>
          <p className="text-white/80 font-medium max-w-xs mx-auto">
            Point your camera at a Lefa Ranger&apos;s QR code to verify your
            visit.
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full max-w-xs">
          <Button
            size="lg"
            variant={isScanning ? "destructive" : "default"}
            onClick={() => setIsScanning(!isScanning)}
            className="w-full font-black"
          >
            {isScanning ? "STOP SCANNING" : "START CAMERA"}
          </Button>

          {/* Simulation Button */}
          <Link href="/mint-success">
            <Button
              variant="nature"
              className="w-full font-black border-2 border-white/20"
            >
              🤖 SIMULATE RANGER SCAN
            </Button>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
