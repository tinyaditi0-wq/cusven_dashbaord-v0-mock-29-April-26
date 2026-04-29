"use client";

import { useState } from "react";
import { Anchor, Users, Building2, Bell, Settings, ChevronDown } from "lucide-react";
import CustomerDashboard from "@/components/customer-dashboard";
import VendorDashboard from "@/components/vendor-dashboard";

type Role = "customer" | "vendor";

const roleConfig = {
  customer: {
    label: "Customer View",
    subtitle: "Shipper / Consignee Portal",
    company: "Apex Textiles Ltd",
    avatar: "AT",
    avatarColor: "#0E7C7B",
  },
  vendor: {
    label: "Vendor View",
    subtitle: "Carrier / Agent Portal",
    company: "Pacific Carriers LLC",
    avatar: "PC",
    avatarColor: "#3b82f6",
  },
};

export default function DashboardPage() {
  const [role, setRole] = useState<Role>("customer");
  const cfg = roleConfig[role];

  return (
    <div className="min-h-screen bg-[#0B1E3D] text-[#F4F6F9] font-sans">

      {/* Top Nav */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1E3D]/90 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#0E7C7B] flex items-center justify-center">
              <Anchor className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm tracking-wide text-[#F4F6F9] hidden sm:block">FreightForward</span>
          </div>

          {/* Role Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10">
            <button
              onClick={() => setRole("customer")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200
                ${role === "customer"
                  ? "bg-[#0E7C7B] text-white shadow-md"
                  : "text-[#F4F6F9]/50 hover:text-[#F4F6F9]/80"}`}
            >
              <Users className="w-3.5 h-3.5" />
              Customer View
            </button>
            <button
              onClick={() => setRole("vendor")}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200
                ${role === "vendor"
                  ? "bg-[#0E7C7B] text-white shadow-md"
                  : "text-[#F4F6F9]/50 hover:text-[#F4F6F9]/80"}`}
            >
              <Building2 className="w-3.5 h-3.5" />
              Vendor View
            </button>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 shrink-0">
            <button className="relative w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors">
              <Bell className="w-4 h-4 text-[#F4F6F9]/60" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#E8A838]" />
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 transition-colors">
              <Settings className="w-4 h-4 text-[#F4F6F9]/60" />
            </button>
            <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                style={{ backgroundColor: cfg.avatarColor }}>
                {cfg.avatar}
              </div>
              <span className="text-xs text-[#F4F6F9]/70 hidden md:block">{cfg.company}</span>
              <ChevronDown className="w-3 h-3 text-[#F4F6F9]/40" />
            </button>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="border-b border-white/5 bg-gradient-to-r from-[#0B1E3D] to-[#0d2548]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold text-[#F4F6F9] tracking-tight">{cfg.label}</h1>
              <p className="text-sm text-[#F4F6F9]/50 mt-0.5">{cfg.subtitle} — {cfg.company}</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#F4F6F9]/40">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Live data · Updated just now
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
        <div
          key={role}
          className="animate-in fade-in slide-in-from-bottom-2 duration-300"
        >
          {role === "customer" ? <CustomerDashboard /> : <VendorDashboard />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between text-xs text-[#F4F6F9]/30">
          <span>FreightForward SaaS Platform © 2025</span>
          <span>v2.4.1</span>
        </div>
      </footer>
    </div>
  );
}
