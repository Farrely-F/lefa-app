import "@/app/globals.css";
import { Nunito } from "next/font/google";
import { cn } from "@/lib/utils";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata = {
  title: "Lefa Admin Portal",
  description: "Management portal for Lefa Rangers and Admins",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white font-black text-xl">
            L
          </div>
          <span className="font-black text-xl tracking-tight">
            Lefa <span className="text-gray-400 font-medium">Admin</span>
          </span>
        </div>
        <div className="text-sm font-bold text-gray-400">v1.0.0 (MVP)</div>
      </nav>
      <main className="flex-1 flex flex-col max-w-5xl mx-auto w-full p-6">
        {children}
      </main>
    </>
  );
}
