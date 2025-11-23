"use client";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface QuestCardProps {
  title: string;
  points: number;
  image?: string;
  location?: string;
  onClick?: () => void;
}

export function QuestCard({
  title,
  points,
  image,
  location,
  onClick,
}: QuestCardProps) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className="bg-white border-2 border-gray-100 rounded-3xl p-4 shadow-sm flex flex-col gap-3"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg text-ink leading-tight">{title}</h3>
          {location && (
            <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
              <MapPin size={12} />
              <span>{location}</span>
            </div>
          )}
        </div>
        <span className="bg-brand/10 text-brand-dark px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider">
          +{points} XP
        </span>
      </div>

      <div className="h-32 bg-gray-100 rounded-2xl w-full flex items-center justify-center text-gray-400 text-sm overflow-hidden relative">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={title} className="w-full h-full object-cover" />
        ) : (
          <span>Quest Image</span>
        )}
      </div>

      <Button variant="default" className="w-full rounded-xl" onClick={onClick}>
        START MISSION
      </Button>
    </motion.div>
  );
}
