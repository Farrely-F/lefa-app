"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Loader2, MapPin, ShieldCheck, Wallet } from "lucide-react";

export default function WelcomePage() {
  const [step, setStep] = useState<"welcome" | "login" | "wallet" | "kyc">(
    "welcome"
  );
  const [loading, setLoading] = useState(false);
  const [nik, setNik] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("wallet");
    }, 1500);
  };

  const handleWalletSetup = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("kyc");
    }, 2000);
  };

  const handleComplete = () => {
    if (!nik) return;
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem("isOnboarded", "true");
      setLoading(false);
      router.push("/");
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center text-center space-y-8">
      <AnimatePresence mode="wait">
        {step === "welcome" && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="w-40 h-40 bg-brand rounded-full mx-auto flex items-center justify-center shadow-lg mb-8">
              <MapPin size={64} className="text-white" />
            </div>
            <h1 className="text-4xl font-black text-brand-dark">Lefa</h1>
            <p className="text-xl font-bold text-ink/60">
              Travel to Earn.
              <br />
              Explore Indonesia, Collect Badges.
            </p>
            <Button
              size="lg"
              className="w-full max-w-xs mt-8"
              onClick={() => setStep("login")}
            >
              Get Started
            </Button>
          </motion.div>
        )}

        {step === "login" && (
          <motion.div
            key="login"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6 w-full"
          >
            <h2 className="text-2xl font-black text-ink">Create Account</h2>
            <p className="text-ink/60">
              Join thousands of travelers exploring the archipelago.
            </p>
            <div className="space-y-4 pt-4">
              <Button
                variant="outline"
                size="lg"
                className="w-full relative"
                onClick={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    <span className="absolute left-4 text-xl">G</span>
                    Sign in with Google
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full relative"
                onClick={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    <span className="absolute left-4 text-xl"></span>
                    Sign in with Apple
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        )}

        {step === "wallet" && (
          <motion.div
            key="wallet"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            onAnimationComplete={handleWalletSetup}
            className="space-y-6"
          >
            <div className="w-32 h-32 bg-nature/20 rounded-full mx-auto flex items-center justify-center animate-pulse">
              <Wallet size={48} className="text-nature" />
            </div>
            <h2 className="text-2xl font-black text-ink">Setting up Wallet</h2>
            <p className="text-ink/60">
              Creating your secure travel passport...
              <br />
              <span className="text-xs text-ink/40">
                (Powered by Account Abstraction)
              </span>
            </p>
          </motion.div>
        )}

        {step === "kyc" && (
          <motion.div
            key="kyc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 w-full"
          >
            <div className="w-20 h-20 bg-brand-light/20 rounded-full mx-auto flex items-center justify-center mb-4">
              <ShieldCheck size={32} className="text-brand-dark" />
            </div>
            <h2 className="text-2xl font-black text-ink">One Last Thing</h2>
            <p className="text-ink/60">
              To prevent farming and ensure fair rewards, please enter your
              Citizen ID (NIK).
            </p>
            <div className="pt-4 space-y-4">
              <input
                type="text"
                placeholder="Enter 16-digit NIK"
                value={nik}
                onChange={(e) => setNik(e.target.value)}
                className="w-full p-4 rounded-2xl border-2 border-ink/20 bg-white text-lg font-bold text-center focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/10 transition-all"
              />
              <Button
                size="lg"
                className="w-full"
                onClick={handleComplete}
                disabled={!nik || loading}
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  "Unlock Rewards"
                )}
              </Button>
              <p className="text-xs text-ink/40">
                Your data is encrypted and only used for verification.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
