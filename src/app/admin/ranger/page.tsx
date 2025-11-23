import { Button } from "@/components/ui/button";
import { QrCode, MapPin, History, LogOut } from "lucide-react";
import Link from "next/link";

export default function RangerDashboard() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-ink">
            Ranger Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-500 font-medium">
            West Java Region • Ranger ID: #WJ-001
          </p>
        </div>
        <Link href="/admin">
          <Button
            variant="ghost"
            size="sm"
            className="text-red-500 hover:bg-red-50 w-full sm:w-auto"
          >
            <LogOut size={18} className="mr-2" />
            Logout
          </Button>
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Quick Action: Verify Visitor */}
        <Link href="/admin/ranger/generate?type=badge" className="group">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-gray-100 shadow-sm hover:shadow-md hover:border-brand transition-all h-full flex flex-col gap-4">
            <div className="w-14 h-14 sm:w-12 sm:h-12 bg-brand/10 rounded-xl flex items-center justify-center text-brand group-hover:scale-110 transition-transform">
              <MapPin size={28} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-ink">
                Verify Visitor
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm">
                Generate QR for Province Badge claim.
              </p>
            </div>
            <Button
              className="w-full mt-auto h-12 sm:h-auto text-base"
              variant="default"
            >
              Generate Badge QR
            </Button>
          </div>
        </Link>

        {/* Quick Action: Verify Quest */}
        <Link href="/admin/ranger/generate?type=quest" className="group">
          <div className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm hover:shadow-md hover:border-yellow-400 transition-all h-full flex flex-col gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600 group-hover:scale-110 transition-transform">
              <QrCode size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-ink">Verify Quest</h3>
              <p className="text-gray-400 text-sm">
                Generate QR for Quest completion (Tokens).
              </p>
            </div>
            <Button
              className="w-full mt-auto bg-yellow-400 hover:bg-yellow-500 text-yellow-900 shadow-[0_4px_0_0_#ca8a04]"
              variant="default"
            >
              Generate Quest QR
            </Button>
          </div>
        </Link>

        {/* Stats Card */}
        <div className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm h-full flex flex-col gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
            <History size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-ink">Recent Activity</h3>
            <div className="mt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">
                  Today&apos;s Verifications
                </span>
                <span className="font-bold text-ink">12</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tokens Distributed</span>
                <span className="font-bold text-ink">6,000 LEFA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Logs (Mock) */}
      <div className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="font-bold text-lg text-ink">Verification Log</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-4 flex items-center justify-between hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-xs">
                  U{i}
                </div>
                <div>
                  <p className="font-bold text-sm text-ink">User #{8392 + i}</p>
                  <p className="text-xs text-gray-400">
                    Verified at 10:{30 + i} AM
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                Success
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
