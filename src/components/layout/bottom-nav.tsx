"use client";
import { Home, Map, QrCode, Trophy, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/quests", icon: Map, label: "Quests" },
    { href: "/scan", icon: QrCode, label: "Scan", isFab: true },
    { href: "/leaderboard", icon: Trophy, label: "Leaderboard" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <div className="w-full max-w-md bg-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pb-6 pt-2 px-6 pointer-events-auto rounded-t-3xl">
        <div className="flex justify-between items-center">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            if (item.isFab) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative -top-8 bg-brand hover:bg-brand-light text-white p-4 rounded-full shadow-[0_4px_0_0_#58A700] transition-transform active:translate-y-1 active:shadow-none"
                >
                  <Icon size={28} strokeWidth={2.5} />
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 transition-colors",
                  isActive ? "text-brand" : "text-gray-400 hover:text-gray-600"
                )}
              >
                <Icon size={24} strokeWidth={isActive ? 3 : 2.5} />
                {/* <span className="text-[10px] font-bold uppercase tracking-wide">{item.label}</span> */}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
