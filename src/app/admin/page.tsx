import { Button } from "@/components/ui/button";
import { Shield, Map, UserCog } from "lucide-react";
import Link from "next/link";

export default function AdminLoginPage() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 gap-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black text-ink">Welcome Back</h1>
        <p className="text-gray-500 font-medium">
          Select your role to access the portal
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {/* Ranger Card */}
        <Link href="/admin/ranger" className="group">
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-sm hover:shadow-xl hover:border-brand/50 transition-all flex flex-col items-center text-center gap-4 h-full">
            <div className="w-20 h-20 bg-brand/10 rounded-full flex items-center justify-center text-brand group-hover:scale-110 transition-transform">
              <Map size={40} />
            </div>
            <div>
              <h2 className="text-xl font-black text-ink">Local Ranger</h2>
              <p className="text-gray-400 text-sm mt-1">
                Verify visitors, generate QRs, and manage local quests.
              </p>
            </div>
            <Button className="w-full mt-auto font-bold" variant="default">
              Enter as Ranger
            </Button>
          </div>
        </Link>

        {/* Super Admin Card */}
        <Link href="/admin/super-admin" className="group">
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-sm hover:shadow-xl hover:border-purple-500/50 transition-all flex flex-col items-center text-center gap-4 h-full">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
              <Shield size={40} />
            </div>
            <div>
              <h2 className="text-xl font-black text-ink">Super Admin</h2>
              <p className="text-gray-400 text-sm mt-1">
                Manage provinces, global rewards, and user analytics.
              </p>
            </div>
            <Button className="w-full mt-auto font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-[0_4px_0_0_#7e22ce]">
              Enter as Admin
            </Button>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-2 text-gray-400 text-sm font-medium mt-8">
        <UserCog size={16} />
        <span>Secure Access • Internal Use Only</span>
      </div>
    </div>
  );
}
