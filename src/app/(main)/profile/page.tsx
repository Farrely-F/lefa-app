"use client";
import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { CURRENT_USER } from "@/lib/mock-data";
import { Settings, Share2, Wallet } from "lucide-react";

export default function ProfilePage() {
  return (
    <PageTransition className="flex flex-col gap-6 p-6">
      <header className="flex justify-between items-center">
        <h1 className="font-black text-2xl text-ink">My Profile</h1>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Settings className="text-gray-400" />
        </Button>
      </header>

      {/* Profile Card */}
      <section className="bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center gap-4">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CURRENT_USER.avatar}
            alt="Avatar"
            className="w-24 h-24 rounded-full border-4 border-white shadow-md bg-gray-100"
          />
          <div className="absolute bottom-0 right-0 bg-brand text-white text-xs font-black px-2 py-1 rounded-lg border-2 border-white">
            LVL {CURRENT_USER.level}
          </div>
        </div>

        <div>
          <h2 className="font-black text-xl text-ink">{CURRENT_USER.name}</h2>
          <p className="text-gray-400 font-bold text-sm">
            {CURRENT_USER.email}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full mt-2">
          <div className="bg-gray-50 rounded-2xl p-3 border border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase">
              XP Earned
            </p>
            <p className="font-black text-xl text-brand">{CURRENT_USER.xp}</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-3 border border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase">Balance</p>
            <p className="font-black text-xl text-orange-500">
              {CURRENT_USER.balance}
            </p>
          </div>
        </div>
      </section>

      {/* Wallet Action */}
      <section>
        <Button className="w-full h-16 text-lg flex gap-2 items-center justify-center bg-ink hover:bg-ink-light shadow-[0_4px_0_0_#000000]">
          <Wallet size={24} />
          <span>Open Wallet</span>
        </Button>
      </section>

      {/* Badges Collection */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-black text-xl text-ink">Badges</h3>
          <span className="text-sm font-bold text-brand cursor-pointer hover:underline">
            View All
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {CURRENT_USER.badges.map((badge) => (
            <div
              key={badge.id}
              className="aspect-square bg-white border-2 border-gray-100 rounded-2xl flex flex-col items-center justify-center p-2 gap-1 shadow-sm"
            >
              <span className="text-3xl">{badge.icon}</span>
              <span className="text-[10px] font-bold text-center leading-tight text-gray-500">
                {badge.name}
              </span>
            </div>
          ))}
          {/* Empty Slots */}
          {[1, 2, 3].map((i) => (
            <div
              key={`empty-${i}`}
              className="aspect-square bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center opacity-50"
            >
              <span className="text-2xl text-gray-300">🔒</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <Button variant="outline" className="w-full gap-2">
          <Share2 size={18} />
          Share Profile
        </Button>
      </section>
    </PageTransition>
  );
}
