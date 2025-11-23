import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Welcome to Lefa",
  description: "Travel to Earn",
};

export default function OnboardingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-cream text-ink font-nunito flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md mx-auto">{children}</div>
    </div>
  );
}
