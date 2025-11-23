import { BottomNav } from "@/components/layout/bottom-nav";
import { OnboardingCheck } from "@/components/features/onboarding-check";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      <OnboardingCheck>
        <div className="flex-1">{children}</div>
        <BottomNav />
      </OnboardingCheck>
    </div>
  );
}
