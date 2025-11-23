"use client";
import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { CURRENT_USER, PROVINCE_PROGRESS } from "@/lib/mock-data";
import { MapPin, Trophy, Zap } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <PageTransition className="flex flex-col gap-6 p-6">
      {/* Header / Stats */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CURRENT_USER.avatar}
            alt="Avatar"
            className="w-12 h-12 rounded-full border-2 border-white shadow-sm bg-gray-100"
          />
          <div>
            <h1 className="font-black text-xl text-ink leading-none">
              {CURRENT_USER.name}
            </h1>
            <p className="text-sm text-gray-400 font-bold">
              Lvl {CURRENT_USER.level} Traveler
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-brand-light/20 px-3 py-1.5 rounded-xl">
          <Zap className="text-brand-dark fill-brand-dark" size={16} />
          <span className="font-black text-brand-dark">{CURRENT_USER.xp}</span>
        </div>
      </header>

      {/* Current Location / Province Badge */}
      <section className="relative overflow-hidden rounded-3xl bg-nature text-white p-6 shadow-[0_6px_0_0_#185094]">
        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex items-center gap-2 opacity-90">
            <MapPin size={18} />
            <span className="font-bold uppercase tracking-wider text-sm">
              Current Location
            </span>
          </div>
          <div>
            <h2 className="text-3xl font-black mb-1">
              {PROVINCE_PROGRESS.current}
            </h2>
            <p className="opacity-90 font-medium">Indonesia</p>
          </div>

          <div className="mt-2">
            <div className="flex justify-between text-sm font-bold mb-2">
              <span>Province Progress</span>
              <span>
                {PROVINCE_PROGRESS.collected} / {PROVINCE_PROGRESS.total}
              </span>
            </div>
            <div className="h-4 bg-black/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-light"
                style={{
                  width: `${
                    (PROVINCE_PROGRESS.collected / PROVINCE_PROGRESS.total) *
                    100
                  }%`,
                }}
              />
            </div>
            <p className="text-xs mt-2 font-medium opacity-80">
              Next Reward: {PROVINCE_PROGRESS.nextReward}
            </p>
          </div>
        </div>

        {/* Decorative Background Pattern */}
        <div className="absolute -right-10 -bottom-10 opacity-10">
          <Trophy size={200} />
        </div>

        {/* Claim Button Overlay */}
        <div className="absolute top-4 right-4 z-20">
          <Link href="/scan?type=claim_badge">
            <Button
              size="sm"
              className="bg-white text-nature hover:bg-white/90 border-0 shadow-lg font-black animate-pulse"
            >
              CLAIM BADGE
            </Button>
          </Link>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-4">
        <Link href="/quests" className="w-full">
          <Button
            variant="outline"
            className="w-full h-auto py-6 flex flex-col gap-2 border-2 border-gray-200 shadow-[0_4px_0_0_#e5e7eb] hover:bg-gray-50"
          >
            <span className="text-3xl">🗺️</span>
            <span className="font-bold text-ink">Find Quests</span>
          </Button>
        </Link>
        <Link href="/scan" className="w-full">
          <Button
            variant="outline"
            className="w-full h-auto py-6 flex flex-col gap-2 border-2 border-gray-200 shadow-[0_4px_0_0_#e5e7eb] hover:bg-gray-50"
          >
            <span className="text-3xl">📸</span>
            <span className="font-bold text-ink">Scan QR</span>
          </Button>
        </Link>
      </section>

      {/* Daily Tip or Promo */}
      <section className="bg-orange-100 rounded-3xl p-6 border-2 border-orange-200 text-orange-800">
        <h3 className="font-black text-lg mb-2">💡 Travel Tip</h3>
        <p className="font-medium leading-relaxed">
          Did you know? Scanning a QR code at a local heritage site gives you 2x
          XP on weekends!
        </p>
      </section>
    </PageTransition>
  );
}
