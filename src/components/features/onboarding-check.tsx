"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export function OnboardingCheck({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    // Check if user has onboarded
    const isOnboarded = localStorage.getItem("isOnboarded");
    if (!isOnboarded) {
      router.push("/welcome");
    } else {
      setIsAuthorized(true);
    }
  }, [router]);

  if (!isAuthorized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-cream">
        <Loader2 className="animate-spin text-brand" size={48} />
      </div>
    );
  }

  return <>{children}</>;
}
