import { Button } from "@/components/ui/button";
import { Users, Map, Trophy, TrendingUp, LogOut, Plus } from "lucide-react";
import Link from "next/link";

export default function SuperAdminDashboard() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-ink">
            Super Admin
          </h1>
          <p className="text-sm sm:text-base text-gray-500 font-medium">
            Global Overview • Lefa HQ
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

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-gray-100 shadow-sm flex items-center gap-3 sm:gap-4">
          <div className="w-14 h-14 sm:w-12 sm:h-12 bg-brand/10 rounded-xl flex items-center justify-center text-brand flex-shrink-0">
            <Users size={28} className="sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-gray-400 text-xs sm:text-sm font-bold uppercase truncate">
              Total Users
            </p>
            <p className="text-2xl sm:text-3xl font-black text-ink">12,450</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
            <Map size={24} />
          </div>
          <div>
            <p className="text-gray-400 text-sm font-bold uppercase">
              Active Regions
            </p>
            <p className="text-3xl font-black text-ink">8</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-gray-400 text-sm font-bold uppercase">
              Tokens Distributed
            </p>
            <p className="text-3xl font-black text-ink">1.2M</p>
          </div>
        </div>
      </div>

      {/* Management Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Province Management */}
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-6 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg sm:text-xl font-black text-ink flex items-center gap-2">
              <Map size={20} className="text-gray-400" />
              Managed Provinces
            </h2>
            <Button size="sm" variant="outline" className="w-full sm:w-auto">
              <Plus size={16} className="mr-1" /> Add New
            </Button>
          </div>
          <div className="space-y-4">
            {[
              { name: "West Java", users: "4.2k", status: "Active" },
              { name: "Bali", users: "3.8k", status: "Active" },
              { name: "Yogyakarta", users: "2.1k", status: "Active" },
              { name: "Lombok", users: "1.5k", status: "Beta" },
            ].map((province) => (
              <div
                key={province.name}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100"
              >
                <div>
                  <p className="font-bold text-ink">{province.name}</p>
                  <p className="text-xs text-gray-400">
                    {province.users} Active Travelers
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    province.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {province.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Growth Chart Placeholder */}
        <div className="bg-white rounded-3xl border-2 border-gray-100 p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-ink flex items-center gap-2">
              <TrendingUp size={20} className="text-gray-400" />
              Growth Analytics
            </h2>
            <select className="bg-gray-50 border border-gray-200 rounded-lg text-sm px-2 py-1 font-bold text-gray-500">
              <option>Last 30 Days</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="flex-1 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center min-h-[200px]">
            <p className="text-gray-400 font-bold text-sm">
              Chart Visualization Placeholder
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
              <p className="text-purple-400 text-xs font-bold uppercase">
                New Signups
              </p>
              <p className="text-2xl font-black text-purple-700">+128</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
              <p className="text-orange-400 text-xs font-bold uppercase">
                Retention Rate
              </p>
              <p className="text-2xl font-black text-orange-700">64%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
