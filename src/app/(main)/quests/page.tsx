"use client";
import { PageTransition } from "@/components/layout/page-transition";
import { QuestCard } from "@/components/features/quest-card";
import { QUESTS } from "@/lib/mock-data";

export default function QuestsPage() {
  return (
    <PageTransition className="flex flex-col gap-6 p-6">
      <header>
        <h1 className="font-black text-3xl text-ink mb-2">Available Quests</h1>
        <p className="text-gray-400 font-bold">
          Explore the area to earn rewards!
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {QUESTS.map((quest) => (
          <QuestCard
            key={quest.id}
            title={quest.title}
            points={quest.points}
            location={quest.location}
            image={quest.image}
            onClick={() => alert(`Starting quest: ${quest.title}`)}
          />
        ))}
      </div>
    </PageTransition>
  );
}
