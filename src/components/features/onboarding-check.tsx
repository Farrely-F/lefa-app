"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function OnboardingCheck() {
  const router = useRouter();

  useEffect(() => {
    // Check if user has onboarded
    const isOnboarded = localStorage.getItem("isOnboarded");
    if (!isOnboarded) {
      router.push("/welcome");
    }
  }, [router]);

  return null;
}
