"use client";

import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { QUESTS } from "@/lib/mock-data";
import { CheckCircle, Share2, Trophy } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import confetti from "canvas-confetti";
import { useSearchParams } from "next/navigation";

export function QuestSuccessView() {
  const searchParams = useSearchParams();
  const questId = searchParams.get("id");
  const quest = QUESTS.find((q) => q.id === Number(questId));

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

  if (!quest) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Quest not found</p>
      </div>
    );
  }

  return (
    <PageTransition className="flex flex-col h-full p-6 items-center justify-center text-center bg-brand text-white">
      <div className="mb-8 relative">
        <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full" />
        <div className="text-9xl animate-[bounce_2s_infinite] relative z-10 drop-shadow-2xl">
          💰
        </div>
      </div>

      <div className="space-y-2 mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1 rounded-full text-sm font-bold backdrop-blur-sm mb-2">
          <CheckCircle size={16} />
          <span>MISSION COMPLETE</span>
        </div>
        <h1 className="font-black text-4xl leading-none">{quest.title}</h1>
        <p className="text-white/80 font-medium text-lg">
          You&apos;ve earned rewards!
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl w-full max-w-xs mb-8 border border-white/20">
        <p className="text-sm opacity-80 mb-1">Reward Collected</p>
        <div className="flex items-center justify-center gap-2">
          <Trophy className="text-yellow-300" size={32} />
          <p className="font-black text-4xl text-white">+{quest.points}</p>
        </div>
        <p className="font-bold text-xl mt-1">LEFA Tokens</p>
      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        <Link href="/quests" className="w-full">
          <Button
            size="lg"
            className="w-full bg-white text-brand hover:bg-white/90 font-black shadow-lg"
          >
            FIND MORE QUESTS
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
