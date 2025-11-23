"use client";
import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { NEW_BADGE } from "@/lib/mock-data";
import { CheckCircle, Share2 } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function MintSuccessPage() {
  useEffect(() => {
    // Trigger confetti on mount
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <PageTransition className="flex flex-col h-full p-6 items-center justify-center text-center bg-nature text-white">
      <div className="mb-8 relative">
        <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full" />
        <div className="text-9xl animate-[bounce_2s_infinite] relative z-10 drop-shadow-2xl">
          {NEW_BADGE.icon}
        </div>
      </div>

      <div className="space-y-2 mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1 rounded-full text-sm font-bold backdrop-blur-sm mb-2">
          <CheckCircle size={16} />
          <span>MINT SUCCESSFUL</span>
        </div>
        <h1 className="font-black text-4xl leading-none">{NEW_BADGE.name}</h1>
        <p className="text-white/80 font-medium text-lg">
          Province Badge Collected!
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl w-full max-w-xs mb-8 border border-white/20">
        <p className="text-sm opacity-80 mb-1">Reward</p>
        <p className="font-black text-2xl text-brand-light">+500 LEFA</p>
        <div className="h-px bg-white/20 my-4" />
        <p className="text-sm opacity-80 mb-1">Minted on</p>
        <p className="font-bold">{NEW_BADGE.date}</p>
      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Link href="/profile" className="w-full">
          <Button
            size="lg"
            className="w-full bg-white text-nature hover:bg-white/90 font-black shadow-lg"
          >
            VIEW IN WALLET
          </Button>
        </Link>
        <Button variant="ghost" className="w-full text-white hover:bg-white/10">
          <Share2 size={18} className="mr-2" />
          Share Achievement
        </Button>
      </div>
    </PageTransition>
  );
}
