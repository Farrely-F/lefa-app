"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, RefreshCw, Copy, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function QRGeneratorPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "badge";
  const isQuest = type === "quest";

  const [qrValue, setQrValue] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [isCopied, setIsCopied] = useState(false);

  // Simulate QR generation and timer
  useEffect(() => {
    const generateNewQR = () => {
      const randomString = Math.random().toString(36).substring(7);
      setQrValue(`lefa://${type}/${randomString}`);
      setTimeLeft(60);
    };

    generateNewQR();

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          generateNewQR();
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [type]);

  const handleCopy = () => {
    navigator.clipboard.writeText(qrValue);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-8 max-w-2xl mx-auto w-full">
      <header className="flex items-center gap-4">
        <Link href="/admin/ranger">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft size={24} />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-black text-ink">
            Generate {isQuest ? "Quest" : "Badge"} QR
          </h1>
          <p className="text-gray-500 font-medium">
            Ask the visitor to scan this code
          </p>
        </div>
      </header>

      <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-lg flex flex-col items-center gap-8">
        {/* QR Code Placeholder */}
        <div className="relative w-64 h-64 bg-gray-900 rounded-2xl flex items-center justify-center overflow-hidden group">
          <div className="absolute inset-0 bg-white p-4">
            {/* Mock QR Pattern */}
            <div className="w-full h-full border-4 border-black flex flex-wrap content-start p-2 gap-1">
              {/* Simple CSS Pattern to look like QR */}
              {Array.from({ length: 64 }).map((_, i) => (
                <div
                  key={i}
                  className={`w-6 h-6 ${
                    Math.random() > 0.5 ? "bg-black" : "bg-transparent"
                  }`}
                />
              ))}
              {/* Corner Squares */}
              <div className="absolute top-4 left-4 w-12 h-12 border-4 border-black bg-white flex items-center justify-center">
                <div className="w-6 h-6 bg-black" />
              </div>
              <div className="absolute top-4 right-4 w-12 h-12 border-4 border-black bg-white flex items-center justify-center">
                <div className="w-6 h-6 bg-black" />
              </div>
              <div className="absolute bottom-4 left-4 w-12 h-12 border-4 border-black bg-white flex items-center justify-center">
                <div className="w-6 h-6 bg-black" />
              </div>
            </div>
          </div>

          {/* Overlay for Expired/Regenerating */}
          {timeLeft === 60 && (
            <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
              <RefreshCw className="animate-spin text-brand" size={48} />
            </div>
          )}
        </div>

        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-gray-100 rounded-full text-sm font-mono font-bold text-gray-600">
            {qrValue}
            <button onClick={handleCopy} className="ml-2 hover:text-brand">
              {isCopied ? (
                <CheckCircle size={14} className="text-green-500" />
              ) : (
                <Copy size={14} />
              )}
            </button>
          </div>
          <p className="text-red-500 font-bold text-sm animate-pulse">
            Expires in {timeLeft}s
          </p>
        </div>

        <div className="w-full p-4 bg-blue-50 rounded-xl border border-blue-100 text-blue-700 text-sm">
          <p className="font-bold mb-1">Ranger Instruction:</p>
          <ul className="list-disc list-inside space-y-1 opacity-80">
            <li>Verify the visitor&apos;s physical presence.</li>
            <li>Check their photo proof if required.</li>
            <li>Do not share this screen via screenshot.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
