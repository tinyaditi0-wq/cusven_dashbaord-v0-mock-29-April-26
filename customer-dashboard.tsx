"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer,
} from "recharts";
import {
  Ship, Plane, Truck, TrendingUp, TrendingDown,
  Package, Clock, CheckCircle, AlertTriangle, FileText,
  Download, ArrowRight,
} from "lucide-react";

// ── KPI data ──────────────────────────────────────────────────────────────────
const customerKPIs = [
  { label: "Active Shipments", value: 47, change: 8.2, icon: Package, color: "#0E7C7B" },
  { label: "Pending Confirmation", value: 12, change: -4.5, icon: Clock, color: "#E8A838" },
  { label: "Delivered This Month", value: 31, change: 12.1, icon: CheckCircle, color: "#22c55e" },
  { label: "Delayed / At Risk", value: 5, change: -2.0, icon: AlertTriangle, color: "#ef4444" },
];

// ── Shipment tracker ───────────────────────────────────────────────────────────
const shipments = [
  { ref: "FRT-2025-10421", mode: "Sea", origin: "Shanghai", dest: "Rotterdam", status: "In Transit", eta: "2025-05-14", lastEvent: "Vessel departed Shanghai – 6h ago" },
  { ref: "FRT-2025-10398", mode: "Air", origin: "Dubai", dest: "Los Angeles", status: "Customs Clearance", eta: "2025-05-02", lastEvent: "Arrived at LAX customs – 3h ago" },
  { ref: "FRT-2025-10375", mode: "Road", origin: "Hamburg", dest: "Rotterdam", status: "Delivered", eta: "2025-04-29", lastEvent: "POD signed – 1d ago" },
  { ref: "FRT-2025-10350", mode: "Sea", origin: "Singapore", dest: "Mumbai", status: "At Port", eta: "2025-05-06", lastEvent: "Awaiting berth allocation – 5h ago" },
  { ref: "FRT-2025-10340", mode: "Air", origin: "Mumbai", dest: "New York", status: "In Transit", eta: "2025-05-03", lastEvent: "Departed Mumbai – 2h ago" },
  { ref: "FRT-2025-10312", mode: "Sea", origin: "Colombo", dest: "Felixstowe", status: "Delayed", eta: "2025-04-27", lastEvent: "Vessel missed port cut-off – 2d ago" },
  { ref: "FRT-2025-10299", mode: "Road", origin: "Rotterdam", dest: "Hamburg", status: "In Transit", eta: "2025-05-01", lastEvent: "Truck departed Rotterdam – 4h ago" },
  { ref: "FRT-2025-10284", mode: "Sea", origin: "Los Angeles", dest: "Singapore", status: "In Transit", eta: "2025-05-18", lastEvent: "Vessel departed LA port – 1d ago" },
];

const statusStyle: Record<string, string> = {
  "In Transit": "bg-blue-500/20 text-blue-300 border border-blue-500/30",
  "At Port": "bg-orange-500/20 text-orange-300 border border-orange-500/30",
  "Customs Clearance": "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30",
  "Delivered": "bg-green-500/20 text-green-300 border border-green-500/30",
  "Delayed": "bg-red-500/20 text-red-300 border border-red-500/30",
};

const ModeIcon = ({ mode }: { mode: string }) => {
  if (mode === "Sea") return <Ship className="w-4 h-4 text-[#0E7C7B]" />;
  if (mode === "Air") return <Plane className="w-4 h-4 text-blue-400" />;
  return <Truck className="w-4 h-4 text-orange-400" />;
};

// ── Financial ─────────────────────────────────────────────────────────────────
const financialKPIs = [
  { label: "Total Invoiced (This Month)", value: "$284,750", change: 6.3, highlight: false },
  { label: "Total Paid", value: "$211,200", change: 9.1, highlight: false },
  { label: "Outstanding / Overdue", value: "$73,550", change: 18.4, highlight: true },
];

const invoiceChartData = [
  { month: "Nov", invoiced: 198000, paid: 175000 },
  { month: "Dec", invoiced: 223000, paid: 198000 },
  { month: "Jan", invoiced: 241000, paid: 215000 },
  { month: "Feb", invoiced: 259000, paid: 234000 },
  { month: "Mar", invoiced: 271000, paid: 248000 },
  { month: "Apr", invoiced: 284750, paid: 211200 },
];

// ── Shipment mix ──────────────────────────────────────────────────────────────
const modeMix = [
  { name: "Sea", value: 52 },
  { name: "Air", value: 29 },
  { name: "Road", value: 19 },
];

const directionMix = [
  { name: "Import", value: 44 },
  { name: "Export", value: 56 },
];

const PIE_COLORS_MODE = ["#0E7C7B", "#3b82f6", "#f97316"];
const PIE_COLORS_DIR = ["#a855f7", "#22c55e"];

// ── Upcoming deliveries ───────────────────────────────────────────────────────
const upcoming = [
  { ref: "FRT-2025-10398", mode: "Air", origin: "Dubai", dest: "Los Angeles", eta: "2025-04-28", location: "LAX Customs", status: "Due Today" },
  { ref: "FRT-2025-10312", mode: "Sea", origin: "Colombo", dest: "Felixstowe", eta: "2025-04-27", location: "At Sea", status: "Overdue" },
  { ref: "FRT-2025-10299", mode: "Road", origin: "Rotterdam", dest: "Hamburg", eta: "2025-05-01", location: "En Route", status: "On Track" },
  { ref: "FRT-2025-10350", mode: "Sea", origin: "Singapore", dest: "Mumbai", eta: "2025-05-02", location: "Port waiting", status: "On Track" },
  { ref: "FRT-2025-10340", mode: "Air", origin: "Mumbai", dest: "New York", eta: "2025-05-03", location: "In Flight", status: "On Track" },
];

const etaStyle: Record<string, string> = {
  "Due Today": "text-yellow-300 font-semibold",
  "Overdue": "text-red-400 font-semibold",
  "On Track": "text-green-400",
};

// ── Enquiry pipeline ──────────────────────────────────────────────────────────
const pipeline = [
  { stage: "New Enquiries", count: 18, color: "#64748b" },
  { stage: "Awaiting Quote", count: 11, color: "#E8A838" },
  { stage: "Quoted", count: 7, color: "#3b82f6" },
  { stage: "Won", count: 41, color: "#22c55e" },
  { stage: "Lost", count: 9, color: "#ef4444" },
];

// ── Documents ─────────────────────────────────────────────────────────────────
const documents = [
  { type: "Bill of Lading", ref: "FRT-2025-10421", date: "2025-04-26" },
  { type: "Airway Bill", ref: "FRT-2025-10398", date: "2025-04-25" },
  { type: "Proof of Delivery", ref: "FRT-2025-10375", date: "2025-04-29" },
  { type: "Commercial Invoice", ref: "FRT-2025-10350", date: "2025-04-24" },
  { type: "Packing List", ref: "FRT-2025-10340", date: "2025-04-23" },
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

const CHART_TOOLTIP_STYLE = {
  contentStyle: { backgroundColor: "#0B1E3D", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#F4F6F9" },
  labelStyle: { color: "#F4F6F9" },
};

export default function CustomerDashboard() {
  return (
    <div className="space-y-10">

      {/* 1. KPI Cards */}
      <section>
        <SectionTitle>Shipment Status Overview</SectionTitle>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {customerKPIs.map((k) => <KpiCard key={k.label} {...k} />)}
        </div>
      </section>

      {/* 2. Live Shipment Tracker */}
      <section>
        <SectionTitle>Live Shipment Tracker</SectionTitle>
        <div className="rounded-xl border border-white/10 bg-white/5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[#F4F6F9]/50 text-xs uppercase tracking-wider">
                {["Ref No", "Mode", "Route", "Status", "ETA", "Last Event"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shipments.map((s, i) => (
                <tr key={s.ref} className={`border-b border-white/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? "" : "bg-white/[0.02]"}`}>
                  <td className="px-4 py-3 font-mono text-xs text-[#0E7C7B]">{s.ref}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <ModeIcon mode={s.mode} />
                      <span className="text-[#F4F6F9]/70 text-xs">{s.mode}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-xs text-[#F4F6F9]/80">
                      <span>{s.origin}</span>
                      <ArrowRight className="w-3 h-3 text-[#F4F6F9]/40" />
                      <span>{s.dest}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusStyle[s.status]}`}>{s.status}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#F4F6F9]/70">{s.eta}</td>
                  <td className="px-4 py-3 text-xs text-[#F4F6F9]/60 max-w-[200px]">{s.lastEvent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Financial Summary */}
      <section>
        <SectionTitle>Financial Summary</SectionTitle>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {financialKPIs.map((k) => <KpiCard key={k.label} {...k} />)}
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs text-[#F4F6F9]/50 uppercase tracking-wider mb-4">Monthly Invoiced vs Paid (USD)</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={invoiceChartData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" tick={{ fill: "#F4F6F9", fontSize: 11, opacity: 0.6 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#F4F6F9", fontSize: 11, opacity: 0.6 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip {...CHART_TOOLTIP_STYLE} formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} />
              <Legend wrapperStyle={{ color: "#F4F6F9", opacity: 0.7, fontSize: 12 }} />
              <Bar dataKey="invoiced" name="Invoiced" fill="#0E7C7B" radius={[4, 4, 0, 0]} />
              <Bar dataKey="paid" name="Paid" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 4. Shipment Mix */}
      <section>
        <SectionTitle>Shipment Mix — Mode & Direction</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: "By Transport Mode", data: modeMix, colors: PIE_COLORS_MODE, total: 90 },
            { title: "By Direction", data: directionMix, colors: PIE_COLORS_DIR, total: 90 },
          ].map(({ title, data, colors, total }) => (
            <div key={title} className="rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-[#F4F6F9]/50 uppercase tracking-wider mb-2">{title}</p>
              <div className="flex items-center gap-4">
                <ResponsiveContainer width={160} height={160}>
                  <PieChart>
                    <Pie data={data} cx="50%" cy="50%" innerRadius={48} outerRadius={72} dataKey="value" paddingAngle={2}>
                      {data.map((_, idx) => <Cell key={idx} fill={colors[idx]} />)}
                    </Pie>
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="#F4F6F9" fontSize={15} fontWeight={700}>{total}</text>
                    <text x="50%" y="62%" textAnchor="middle" dominantBaseline="middle" fill="#F4F6F9" fontSize={9} opacity={0.5}>total</text>
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-col gap-2 flex-1">
                  {data.map((d, idx) => (
                    <div key={d.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors[idx] }} />
                        <span className="text-xs text-[#F4F6F9]/70">{d.name}</span>
                      </div>
                      <span className="text-xs font-semibold text-[#F4F6F9]">{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Upcoming Deliveries */}
      <section>
        <SectionTitle>Upcoming Deliveries — Next 7 Days</SectionTitle>
        <div className="rounded-xl border border-white/10 bg-white/5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-[#F4F6F9]/50 text-xs uppercase tracking-wider">
                {["Ref No", "Mode", "Route", "ETA", "Current Location", ""].map((h, i) => (
                  <th key={i} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {upcoming.map((u) => (
                <tr key={u.ref} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-[#0E7C7B]">{u.ref}</td>
                  <td className="px-4 py-3"><ModeIcon mode={u.mode} /></td>
                  <td className="px-4 py-3 text-xs text-[#F4F6F9]/80">
                    {u.origin} <ArrowRight className="inline w-3 h-3 mx-0.5 opacity-40" /> {u.dest}
                  </td>
                  <td className={`px-4 py-3 text-xs ${etaStyle[u.status]}`}>{u.eta}</td>
                  <td className="px-4 py-3 text-xs text-[#F4F6F9]/60">{u.location}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium
                      ${u.status === "Overdue" ? "bg-red-500/20 text-red-300 border border-red-500/30"
                        : u.status === "Due Today" ? "bg-yellow-500/20 text-yellow-300 border border-yellow-500/30"
                        : "bg-green-500/20 text-green-300 border border-green-500/30"}`}>
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Enquiry Pipeline */}
      <section>
        <SectionTitle>Enquiries & Quotes Pipeline</SectionTitle>
        <div className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-3">
          {pipeline.map((p) => (
            <div key={p.stage} className="flex items-center gap-3">
              <span className="text-xs text-[#F4F6F9]/60 w-36 shrink-0">{p.stage}</span>
              <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${(p.count / 50) * 100}%`, backgroundColor: p.color }} />
              </div>
              <span className="text-sm font-bold text-[#F4F6F9] w-8 text-right">{p.count}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Recent Documents */}
      <section>
        <SectionTitle>Recent Documents</SectionTitle>
        <div className="rounded-xl border border-white/10 bg-white/5 overflow-hidden">
          {documents.map((d, i) => (
            <div key={d.ref + d.type} className={`flex items-center justify-between px-5 py-3.5 ${i < documents.length - 1 ? "border-b border-white/5" : ""} hover:bg-white/5 transition-colors`}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0E7C7B]/20 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#0E7C7B]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#F4F6F9]">{d.type}</div>
                  <div className="text-xs text-[#F4F6F9]/50 font-mono">{d.ref} · {d.date}</div>
                </div>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0E7C7B]/20 text-[#0E7C7B] hover:bg-[#0E7C7B]/30 transition-colors">
                <Download className="w-3 h-3" />
                Download
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
