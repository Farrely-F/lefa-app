"use client";

import { PageTransition } from "@/components/layout/page-transition";
import { QuestCard } from "@/components/features/quest-card";
import { QUESTS } from "@/lib/mock-data";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, MapPin, Clock, Trophy } from "lucide-react";
import Link from "next/link";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

export function QuestsView() {
  const [selectedQuest, setSelectedQuest] = useState<(typeof QUESTS)[0] | null>(
    null
  );

  return (
    <PageTransition className="flex flex-col gap-6 p-6 pb-32">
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
            onClick={() => setSelectedQuest(quest)}
          />
        ))}
      </div>

      <Drawer
        open={!!selectedQuest}
        onOpenChange={(open) => !open && setSelectedQuest(null)}
      >
        <DrawerContent className="bg-white rounded-t-3xl max-h-[90vh]">
          <div className="mx-auto w-full max-w-md">
            <DrawerHeader className="hidden">
              <DrawerTitle>{selectedQuest?.title}</DrawerTitle>
              <DrawerDescription>Quest Details</DrawerDescription>
            </DrawerHeader>

            <div className="p-6 overflow-y-auto">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-6 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedQuest?.image}
                  alt={selectedQuest?.title}
                  className="w-full h-full object-cover"
                />
                <DrawerClose asChild>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-2 right-2 bg-black/20 text-white hover:bg-black/40 rounded-full"
                  >
                    <X size={20} />
                  </Button>
                </DrawerClose>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-start">
                  <h2 className="text-2xl font-black text-ink w-3/4">
                    {selectedQuest?.title}
                  </h2>
                  <div className="bg-brand-light/20 text-brand-dark px-3 py-1 rounded-full text-sm font-black whitespace-nowrap">
                    +{selectedQuest?.points} LEFA
                  </div>
                </div>

                <div className="flex gap-4 text-sm font-bold text-gray-400">
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    <span>{selectedQuest?.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>30 min</span>
                  </div>
                </div>

                <p className="text-ink/80 leading-relaxed">
                  {selectedQuest?.description ||
                    "Complete this mission to earn rewards and discover hidden gems in the area. Make sure to verify your visit with the local ranger or merchant."}
                </p>

                <div className="bg-cream p-4 rounded-xl border-2 border-ink/5">
                  <h3 className="font-bold text-ink mb-2 flex items-center gap-2">
                    <Trophy size={16} className="text-brand" />
                    Rewards
                  </h3>
                  <ul className="text-sm text-ink/60 space-y-1 list-disc list-inside">
                    <li>{selectedQuest?.points} LEFA Tokens</li>
                    <li>XP Boost for Region Badge</li>
                    <li>Unlock &quot;Local Explorer&quot; Status</li>
                  </ul>
                </div>
              </div>
            </div>

            <DrawerFooter className="p-6 pt-0">
              <Link
                href={`/scan?type=quest&id=${selectedQuest?.id}`}
                className="w-full"
              >
                <Button
                  size="lg"
                  className="w-full font-black text-lg h-14 shadow-xl"
                >
                  START MISSION
                </Button>
              </Link>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </PageTransition>
  );
}
