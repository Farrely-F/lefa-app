"use client";

import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { ScanLine, Camera, MapPin, Trophy } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

export function ScanView() {
  const [isScanning, setIsScanning] = useState(true);
  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const questId = searchParams.get("id");

  const isQuest = type === "quest";

  return (
    <PageTransition className="flex flex-col h-full p-6 relative overflow-hidden bg-black">
      {/* Camera Viewfinder (Mock) */}
      <div className="absolute inset-0 z-0">
        {isScanning ? (
          <div className="w-full h-full bg-gray-900 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <p className="text-white/20 font-bold text-xl flex items-center gap-2">
                <Camera size={24} />
                Camera Feed
              </p>
            </div>
            {/* Scanning Animation */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 border-2 border-white/30 rounded-3xl overflow-hidden">
              <div
                className={cn(
                  "absolute left-0 w-full h-1 shadow-[0_0_20px_rgba(52,211,153,0.8)] animate-[scan_2s_ease-in-out_infinite]",
                  isQuest
                    ? "bg-yellow-400 shadow-yellow-400/50"
                    : "bg-brand-light"
                )}
              />
              <div
                className={cn(
                  "absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 rounded-tl-xl",
                  isQuest ? "border-yellow-400" : "border-brand"
                )}
              />
              <div
                className={cn(
                  "absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 rounded-tr-xl",
                  isQuest ? "border-yellow-400" : "border-brand"
                )}
              />
              <div
                className={cn(
                  "absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 rounded-bl-xl",
                  isQuest ? "border-yellow-400" : "border-brand"
                )}
              />
              <div
                className={cn(
                  "absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 rounded-br-xl",
                  isQuest ? "border-yellow-400" : "border-brand"
                )}
              />
            </div>
          </div>
        ) : (
          <div className="w-full h-full bg-black flex items-center justify-center">
            <p className="text-white/50">Camera Paused</p>
          </div>
        )}
      </div>

      {/* Overlay UI */}
      <div className="relative z-10 flex flex-col justify-between h-full pt-12 pb-24">
        <div className="text-center space-y-4">
          <div
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border",
              isQuest
                ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-300"
                : "bg-brand/20 border-brand/50 text-brand-light"
            )}
          >
            {isQuest ? <Trophy size={18} /> : <MapPin size={18} />}
            <span className="font-bold text-sm uppercase tracking-wider">
              {isQuest ? "Quest Verification" : "Region Check-in"}
            </span>
          </div>

          <div>
            <h2 className="text-white font-black text-3xl mb-2">
              {isQuest ? "Verify Mission" : "Scan QR Code"}
            </h2>
            <p className="text-white/80 font-medium max-w-xs mx-auto leading-relaxed">
              {isQuest
                ? "Scan the merchant's QR code to verify your purchase and claim rewards."
                : "Point your camera at a Lefa Ranger's QR code to verify your visit."}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 items-center w-full max-w-xs mx-auto">
          <Link
            href={isQuest ? `/quest-success?id=${questId}` : "/mint-success"}
            className="w-full"
          >
            <Button
              size="lg"
              className={cn(
                "w-full font-black shadow-lg animate-pulse h-14 text-lg",
                isQuest
                  ? "bg-yellow-400 hover:bg-yellow-300 text-yellow-900"
                  : "bg-brand hover:bg-brand-light text-white"
              )}
            >
              {isQuest ? "SIMULATE MERCHANT SCAN" : "SIMULATE RANGER SCAN"}
            </Button>
          </Link>

          <div className="flex flex-col items-center gap-2">
            <Button
              variant={isScanning ? "destructive" : "outline"}
              onClick={() => setIsScanning(!isScanning)}
              className="rounded-full w-16 h-16 p-0 flex items-center justify-center shadow-xl border-4 border-white/10 hover:scale-105 transition-transform"
            >
              <ScanLine
                size={24}
                className={isScanning ? "animate-pulse" : ""}
              />
            </Button>
            <p className="text-white/60 text-xs font-bold uppercase tracking-widest">
              {isScanning ? "Tap to Pause" : "Tap to Scan"}
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
