"use client";
import { PageTransition } from "@/components/layout/page-transition";
import { Trophy } from "lucide-react";

export default function LeaderboardPage() {
  return (
    <PageTransition className="flex flex-col h-full p-6 items-center justify-center text-center">
      <div className="bg-brand-light/10 p-8 rounded-full mb-6 animate-bounce">
        <Trophy size={64} className="text-brand" />
      </div>

      <h1 className="font-black text-3xl text-ink mb-2">Leaderboard</h1>
      <h2 className="font-bold text-xl text-brand mb-4">Coming Soon!</h2>

      <p className="text-gray-400 font-medium max-w-xs leading-relaxed">
        Compete with other travelers to become the top explorer of the
        archipelago!
      </p>

      <div className="mt-8 flex gap-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-gray-200 animate-pulse"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    </PageTransition>
  );
}
