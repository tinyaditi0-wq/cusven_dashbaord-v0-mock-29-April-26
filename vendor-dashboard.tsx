"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  AreaChart, Area, LineChart, Line, RadialBarChart, RadialBar,
  ResponsiveContainer,
} from "recharts";
import {
  Ship, Plane, Truck, TrendingUp, TrendingDown,
  Package, Clock, CheckCircle, AlertTriangle,
  ArrowUpDown, FileCheck, BadgeAlert,
} from "lucide-react";

// ── KPI data ──────────────────────────────────────────────────────────────────
const vendorKPIs = [
  { label: "Jobs Assigned", value: 38, change: 5.6, icon: Package, color: "#0E7C7B" },
  { label: "Pending Rate Requests", value: 6, change: 20.0, icon: Clock, color: "#E8A838" },
  { label: "Jobs Completed (Month)", value: 29, change: 14.3, icon: CheckCircle, color: "#22c55e" },
  { label: "Jobs Delayed", value: 4, change: -8.0, icon: AlertTriangle, color: "#ef4444" },
];

// ── Rate requests ─────────────────────────────────────────────────────────────
const rateRequests = [
  { ref: "ENQ-2025-00841", mode: "Sea", modeFull: "FCL 40'", origin: "Shanghai", dest: "Rotterdam", cargo: "FCL 40'", deadline: "2025-04-28 14:00", urgent: true },
  { ref: "ENQ-2025-00839", mode: "Air", modeFull: "Air Cargo", origin: "Dubai", dest: "Los Angeles", cargo: "Air Cargo 1,200 KG", deadline: "2025-04-28 18:00", urgent: true },
  { ref: "ENQ-2025-00835", mode: "Road", modeFull: "FTL", origin: "Hamburg", dest: "Rotterdam", cargo: "FTL Truck", deadline: "2025-04-29 09:00", urgent: false },
  { ref: "ENQ-2025-00829", mode: "Sea", modeFull: "FCL 20'", origin: "Singapore", dest: "Mumbai", cargo: "FCL 20'", deadline: "2025-04-29 12:00", urgent: false },
  { ref: "ENQ-2025-00821", mode: "Sea", modeFull: "LCL", origin: "Colombo", dest: "Felixstowe", cargo: "LCL 14 CBM", deadline: "2025-04-30 10:00", urgent: false },
  { ref: "ENQ-2025-00815", mode: "Air", modeFull: "Air Cargo", origin: "Mumbai", dest: "New York", cargo: "Air Cargo 850 KG", deadline: "2025-04-30 17:00", urgent: false },
];

// ── Revenue ───────────────────────────────────────────────────────────────────
const revenueKPIs = [
  { label: "Total Billed (This Month)", value: "$198,400", change: 11.2, highlight: false },
  { label: "Payments Received", value: "$162,750", change: 8.4, highlight: false },
  { label: "Outstanding Receivables", value: "$35,650", change: 22.1, highlight: true },
];

const revenueAreaData = [
  { month: "Nov", revenue: 128000 },
  { month: "Dec", revenue: 145000 },
  { month: "Jan", revenue: 152000 },
  { month: "Feb", revenue: 168000 },
  { month: "Mar", revenue: 181000 },
  { month: "Apr", revenue: 198400 },
];

// ── Job performance ───────────────────────────────────────────────────────────
const jobPerformanceData = [
  { month: "Nov", Sea: 12, Air: 7, Road: 4 },
  { month: "Dec", Sea: 14, Air: 8, Road: 5 },
  { month: "Jan", Sea: 11, Air: 9, Road: 6 },
  { month: "Feb", Sea: 16, Air: 10, Road: 4 },
  { month: "Mar", Sea: 15, Air: 8, Road: 6 },
  { month: "Apr", Sea: 18, Air: 11, Road: 9 },
];

// ── OTD ───────────────────────────────────────────────────────────────────────
const otdGaugeData = [{ name: "OTD", value: 87, fill: "#E8A838" }];

const otdTrendData = [
  { month: "Nov", otd: 82 },
  { month: "Dec", otd: 85 },
  { month: "Jan", otd: 83 },
  { month: "Feb", otd: 88 },
  { month: "Mar", otd: 90 },
  { month: "Apr", otd: 87 },
];

const otdByMode = [
  { mode: "Sea", otd: 85, icon: Ship },
  { mode: "Air", otd: 93, icon: Plane },
  { mode: "Road", otd: 79, icon: Truck },
];

// ── Route / lane activity ──────────────────────────────────────────────────────
const lanes = [
  { origin: "Shanghai", dest: "Rotterdam", mode: "Sea", dir: "Export", jobs: 14, avgDays: 28, otd: 82 },
  { origin: "Dubai", dest: "Los Angeles", mode: "Air", dir: "Export", jobs: 11, avgDays: 3, otd: 96 },
  { origin: "Singapore", dest: "Mumbai", mode: "Sea", dir: "Import", jobs: 9, avgDays: 12, otd: 88 },
  { origin: "Mumbai", dest: "New York", mode: "Air", dir: "Export", jobs: 8, avgDays: 2, otd: 94 },
  { origin: "Hamburg", dest: "Rotterdam", mode: "Road", dir: "Import", jobs: 7, avgDays: 1, otd: 78 },
  { origin: "Colombo", dest: "Felixstowe", mode: "Sea", dir: "Export", jobs: 6, avgDays: 22, otd: 75 },
  { origin: "Los Angeles", dest: "Singapore", mode: "Sea", dir: "Import", jobs: 5, avgDays: 19, otd: 84 },
  { origin: "Rotterdam", dest: "Hamburg", mode: "Road", dir: "Export", jobs: 4, avgDays: 1, otd: 80 },
];

// ── POD tracker ───────────────────────────────────────────────────────────────
const podData = [
  { ref: "FRT-2025-10375", mode: "Road", delivered: "2025-04-29", podStatus: "Submitted", overdue: 0 },
  { ref: "FRT-2025-10298", mode: "Sea", delivered: "2025-04-24", podStatus: "Overdue", overdue: 4 },
  { ref: "FRT-2025-10315", mode: "Air", delivered: "2025-04-27", podStatus: "Pending", overdue: 1 },
  { ref: "FRT-2025-10341", mode: "Road", delivered: "2025-04-26", podStatus: "Overdue", overdue: 2 },
  { ref: "FRT-2025-10360", mode: "Sea", delivered: "2025-04-28", podStatus: "Pending", overdue: 0 },
  { ref: "FRT-2025-10388", mode: "Air", delivered: "2025-04-29", podStatus: "Submitted", overdue: 0 },
];

const podStyle: Record<string, string> = {
  "Submitted": "bg-green-500/20 text-green-300 border border-green-500/30",
  "Pending": "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
  "Overdue": "bg-red-500/20 text-red-300 border border-red-500/30",
};

// ── Rate sheets ───────────────────────────────────────────────────────────────
const rateSheets = [
  { type: "Sea Rates", icon: Ship, count: 18, validity: "Jan 2025 – Jun 2025", topLane: "Shanghai → Rotterdam", expiringSoon: false },
  { type: "Air Rates", icon: Plane, count: 11, validity: "Feb 2025 – Jul 2025", topLane: "Dubai → Los Angeles", expiringSoon: true },
  { type: "Road Rates", icon: Truck, count: 7, validity: "Mar 2025 – May 2025", topLane: "Hamburg → Rotterdam", expiringSoon: true },
];

// ── Sub-components ────────────────────────────────────────────────────────────
function KpiCard({ label, value, change, icon: Icon, color, highlight }: {
  label: string; value: string | number; change: number;
  icon?: React.ElementType; color?: string; highlight?: boolean;
}) {
  const up = change >= 0;
  return (
    <div className={`relative rounded-xl p-5 border flex flex-col gap-3 backdrop-blur-sm
      ${highlight
        ? "bg-[#E8A838]/10 border-[#E8A838]/40"
        : "bg-white/5 border-white/10"
      }`}
      style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.25)" }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#F4F6F9]/60 uppercase tracking-wider">{label}</span>
        {Icon && (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: (color ?? "#0E7C7B") + "22" }}>
            <Icon className="w-4 h-4" style={{ color: color ?? "#0E7C7B" }} />
          </div>
        )}
      </div>
      <div className="text-2xl font-bold text-[#F4F6F9]">{value}</div>
      <div className={`flex items-center gap-1 text-xs font-medium ${up ? "text-green-400" : "text-red-400"}`}>
        {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {up ? "+" : ""}{change}% vs last month
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm font-semibold text-[#0E7C7B] uppercase tracking-widest mb-4 flex items-center gap-2">
      <span className="inline-block w-1 h-4 rounded-full bg-[#0E7C7B]" />
      {children}
    </h2>
  );
}

const ModeIcon = ({ mode, size = 4 }: { mode: string; size?: number }) => {
  const cls = `w-${size} h-${size}`;
  if (mode === "Sea") return <Ship className={`${cls} text-[#0E7C7B]`} />;
  if (mode === "Air") return <Plane className={`${cls} text-blue-400`} />;
  return <Truck className={`${cls} text-orange-400`} />;
};

const CHART_TOOLTIP_STYLE = {
  contentStyle: { backgroundColor: "#0B1E3D", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#F4F6F9" },
  labelStyle: { color: "#F4F6F9" },
};

export default function VendorDashboard() {
  return (
    <div className="space-y-10">

      {/* 1. KPI Cards */}
      <section>
        <SectionTitle>Job Assignment Overview</SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {vendorKPIs.map((k) => <KpiCard key={k.label} {...k} />)}
        </div>
      </section>

      {/* 2. Pending Rate Requests */}
      <section>
        <SectionTitle>Pending Rate Requests</SectionTitle>
        <div className="rounded-xl border border-white/10 bg-white/5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[#F4F6F9]/50 text-xs uppercase tracking-wider">
                {["Enquiry Ref", "Mode", "Lane", "Cargo", "Deadline", "Action"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rateRequests.map((r, i) => (
                <tr key={r.ref} className={`border-b border-white/5 hover:bg-white/5 transition-colors
                  ${r.urgent ? "bg-red-500/5" : i % 2 === 0 ? "" : "bg-white/[0.02]"}`}>
                  <td className="px-4 py-3 font-mono text-xs text-[#0E7C7B]">{r.ref}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <ModeIcon mode={r.mode} />
                      <span className="text-xs text-[#F4F6F9]/70">{r.modeFull}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#F4F6F9]/80">{r.origin} → {r.dest}</td>
                  <td className="px-4 py-3 text-xs text-[#F4F6F9]/60">{r.cargo}</td>
                  <td className={`px-4 py-3 text-xs font-medium ${r.urgent ? "text-red-400" : "text-[#F4F6F9]/60"}`}>
                    {r.urgent && <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 animate-pulse" />}
                    {r.deadline}
                  </td>
                  <td className="px-4 py-3">
                    <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0E7C7B] text-white hover:bg-[#0a6665] transition-colors">
                      Submit Rate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Revenue Summary */}
      <section>
        <SectionTitle>Revenue & Payables Summary</SectionTitle>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {revenueKPIs.map((k) => <KpiCard key={k.label} {...k} />)}
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs text-[#F4F6F9]/50 uppercase tracking-wider mb-4">Revenue Trend — Last 6 Months (USD)</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueAreaData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0E7C7B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0E7C7B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fill: "#F4F6F9", fontSize: 11, opacity: 0.6 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#F4F6F9", fontSize: 11, opacity: 0.6 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip {...CHART_TOOLTIP_STYLE} formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
              <Area type="monotone" dataKey="revenue" stroke="#0E7C7B" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 4. Job Performance by Mode */}
      <section>
        <SectionTitle>Job Performance by Mode</SectionTitle>
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={jobPerformanceData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fill: "#F4F6F9", fontSize: 11, opacity: 0.6 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#F4F6F9", fontSize: 11, opacity: 0.6 }} axisLine={false} tickLine={false} />
              <Tooltip {...CHART_TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ color: "#F4F6F9", opacity: 0.7, fontSize: 12 }} />
              <Bar dataKey="Sea" fill="#0E7C7B" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Air" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Road" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 5. OTD Rate */}
      <section>
        <SectionTitle>On-Time Delivery Rate</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Gauge + OTD by mode */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-5 flex flex-col items-center">
            <p className="text-xs text-[#F4F6F9]/50 uppercase tracking-wider mb-2 self-start">Overall OTD %</p>
            <ResponsiveContainer width="100%" height={180}>
              <RadialBarChart
                cx="50%" cy="80%" innerRadius="60%" outerRadius="100%"
                startAngle={180} endAngle={0}
                data={[{ value: 100, fill: "rgba(255,255,255,0.06)" }, { value: 87, fill: "#E8A838" }]}
              >
                <RadialBar dataKey="value" cornerRadius={6} />
                <text x="50%" y="75%" textAnchor="middle" dominantBaseline="middle" fill="#E8A838" fontSize={32} fontWeight={800}>87%</text>
                <text x="50%" y="88%" textAnchor="middle" dominantBaseline="middle" fill="#F4F6F9" fontSize={11} opacity={0.5}>On-Time Delivery</text>
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-2 w-full">
              {otdByMode.map(({ mode, otd, icon: Icon }) => (
                <div key={mode} className="flex-1 rounded-lg bg-white/5 border border-white/10 p-3 text-center">
                  <Icon className="w-4 h-4 mx-auto mb-1 text-[#0E7C7B]" />
                  <div className={`text-lg font-bold ${otd >= 90 ? "text-green-400" : otd >= 75 ? "text-yellow-400" : "text-red-400"}`}>{otd}%</div>
                  <div className="text-xs text-[#F4F6F9]/50">{mode}</div>
                </div>
              ))}
            </div>
          </div>
          {/* OTD trend line */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs text-[#F4F6F9]/50 uppercase tracking-wider mb-4">OTD Trend — Last 6 Months</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={otdTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" tick={{ fill: "#F4F6F9", fontSize: 11, opacity: 0.6 }} axisLine={false} tickLine={false} />
                <YAxis domain={[75, 95]} tick={{ fill: "#F4F6F9", fontSize: 11, opacity: 0.6 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip {...CHART_TOOLTIP_STYLE} formatter={(v: number) => [`${v}%`, "OTD"]} />
                <Line type="monotone" dataKey="otd" stroke="#E8A838" strokeWidth={2.5} dot={{ fill: "#E8A838", r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 6. Route / Lane Activity */}
      <section>
        <SectionTitle>Route / Lane Activity</SectionTitle>
        <div className="rounded-xl border border-white/10 bg-white/5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[#F4F6F9]/50 text-xs uppercase tracking-wider">
                {["Origin Port", "Dest Port", "Mode", "Direction", "Active Jobs", "Avg Transit", "OTD %"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">
                    <div className="flex items-center gap-1">{h} <ArrowUpDown className="w-3 h-3 opacity-40" /></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lanes.map((l, i) => (
                <tr key={`${l.origin}-${l.dest}`} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? "" : "bg-white/[0.02]"}`}>
                  <td className="px-4 py-3 text-xs font-medium text-[#F4F6F9]/90">{l.origin}</td>
                  <td className="px-4 py-3 text-xs font-medium text-[#F4F6F9]/90">{l.dest}</td>
                  <td className="px-4 py-3"><ModeIcon mode={l.mode} /></td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium
                      ${l.dir === "Export" ? "bg-[#0E7C7B]/20 text-[#0E7C7B] border border-[#0E7C7B]/30"
                        : "bg-purple-500/20 text-purple-300 border border-purple-500/30"}`}>{l.dir}</span>
                  </td>
                  <td className="px-4 py-3 text-sm font-bold text-[#F4F6F9]">{l.jobs}</td>
                  <td className="px-4 py-3 text-xs text-[#F4F6F9]/60">{l.avgDays}d</td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-bold ${l.otd >= 90 ? "text-green-400" : l.otd >= 75 ? "text-yellow-400" : "text-red-400"}`}>
                      {l.otd}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. POD Tracker */}
      <section>
        <SectionTitle>Document Compliance — POD Tracker</SectionTitle>
        <div className="rounded-xl border border-white/10 bg-white/5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[#F4F6F9]/50 text-xs uppercase tracking-wider">
                {["Job Ref", "Mode", "Delivered Date", "POD Status", "Days Overdue"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {podData.map((p, i) => (
                <tr key={p.ref} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? "" : "bg-white/[0.02]"}`}>
                  <td className="px-4 py-3 font-mono text-xs text-[#0E7C7B]">{p.ref}</td>
                  <td className="px-4 py-3"><ModeIcon mode={p.mode} /></td>
                  <td className="px-4 py-3 text-xs text-[#F4F6F9]/70">{p.delivered}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${podStyle[p.podStatus]}`}>
                      {p.podStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {p.overdue > 0
                      ? <span className="text-red-400 font-semibold">{p.overdue}d overdue</span>
                      : <span className="text-[#F4F6F9]/40">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. Rate Sheets Portfolio */}
      <section>
        <SectionTitle>Active Rate Sheets Portfolio</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rateSheets.map(({ type, icon: Icon, count, validity, topLane, expiringSoon }) => (
            <div key={type} className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-3 relative" style={{ boxShadow: "0 4px 32px rgba(0,0,0,0.25)" }}>
              {expiringSoon && (
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8A838]/20 border border-[#E8A838]/40 text-[#E8A838] text-xs font-medium">
                  <BadgeAlert className="w-3 h-3" />
                  Expiring Soon
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0E7C7B]/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#0E7C7B]" />
                </div>
                <div>
                  <div className="font-semibold text-[#F4F6F9]">{type}</div>
                  <div className="text-2xl font-bold text-[#0E7C7B]">{count}</div>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-[#F4F6F9]/50">
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Validity: {validity}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#F4F6F9]/50">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                  <span>Top Lane: {topLane}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
