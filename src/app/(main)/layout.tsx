import { BottomNav } from "@/components/layout/bottom-nav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex-1 pb-24 overflow-y-auto no-scrollbar">
        {children}
      </div>
      <BottomNav />
    </>
  );
}
