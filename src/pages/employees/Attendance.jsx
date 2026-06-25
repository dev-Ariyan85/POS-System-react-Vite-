import { useState } from "react";
import { Search, Calendar, CheckCircle2, XCircle, Clock, AlertTriangle, ChevronLeft, ChevronRight, UserCheck } from "lucide-react";

const records = [
  { id: 1, name: "Rafiq Hasan", date: "25 Jun 2026", checkIn: "08:55 AM", checkOut: "06:05 PM", hours: "9h 10m", status: "Present", avatar: "RH" },
  { id: 2, name: "Shamima Akter", date: "25 Jun 2026", checkIn: "09:10 AM", checkOut: "05:30 PM", hours: "8h 20m", status: "Late", avatar: "SA" },
  { id: 3, name: "Kabir Hossain", date: "25 Jun 2026", checkIn: "08:45 AM", checkOut: "05:00 PM", hours: "8h 15m", status: "Present", avatar: "KH" },
  { id: 4, name: "Nasrin Sultana", date: "25 Jun 2026", checkIn: "09:30 AM", checkOut: "06:15 PM", hours: "8h 45m", status: "Late", avatar: "NS" },
  { id: 5, name: "Jahidul Islam", date: "25 Jun 2026", checkIn: "--:-- --", checkOut: "--:-- --", hours: "0h 0m", status: "Absent", avatar: "JI" },
  { id: 6, name: "Moniara Begum", date: "25 Jun 2026", checkIn: "08:50 AM", checkOut: "05:10 PM", hours: "8h 20m", status: "Present", avatar: "MB" },
  { id: 7, name: "Sabbir Ahmed", date: "25 Jun 2026", checkIn: "08:00 AM", checkOut: "04:00 PM", hours: "8h 0m", status: "Present", avatar: "SB" },
  { id: 8, name: "Fahim Karim", date: "25 Jun 2026", checkIn: "--:-- --", checkOut: "--:-- --", hours: "0h 0m", status: "On Leave", avatar: "FK" },
];

export default function Attendance() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const stats = [
    { label: "Present", value: records.filter((r) => r.status === "Present").length, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Late", value: records.filter((r) => r.status === "Late").length, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Absent", value: records.filter((r) => r.status === "Absent").length, icon: XCircle, color: "text-rose-500", bg: "bg-rose-500/10" },
    { label: "On Leave", value: records.filter((r) => r.status === "On Leave").length, icon: AlertTriangle, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  const filtered = records.filter((r) => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "All" || r.status === status;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const statusColor = (s) => {
    switch (s) {
      case "Present": return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400";
      case "Late": return "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400";
      case "Absent": return "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400";
      case "On Leave": return "bg-purple-50 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400";
      default: return "bg-slate-100 text-slate-600";
    }
  };

  const statusDot = (s) => {
    switch (s) {
      case "Present": return "bg-emerald-500";
      case "Late": return "bg-amber-500";
      case "Absent": return "bg-rose-500";
      case "On Leave": return "bg-purple-500";
      default: return "bg-slate-400";
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 transition-all hover:shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</span>
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
              </div>
              <p className="text-xl font-bold text-slate-800 dark:text-slate-100">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            className="bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300 focus:outline-none"
          >
            <option value="All">All Status</option>
            <option value="Present">Present</option>
            <option value="Late">Late</option>
            <option value="Absent">Absent</option>
            <option value="On Leave">On Leave</option>
          </select>
          <button className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60">
            <Calendar className="w-4 h-4" />
            Today
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Employee</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-left py-3 px-4">Check In</th>
                <th className="text-left py-3 px-4">Check Out</th>
                <th className="text-center py-3 px-4">Hours</th>
                <th className="text-center py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white text-xs font-bold">
                        {r.avatar}
                      </div>
                      <span className="font-medium text-slate-800 dark:text-slate-200">{r.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">{r.date}</td>
                  <td className="py-3 px-4">
                    <span className={`font-mono text-xs font-semibold ${r.status === "Absent" || r.status === "On Leave" ? "text-slate-300 dark:text-slate-600" : "text-slate-700 dark:text-slate-300"}`}>
                      {r.checkIn}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-mono text-xs font-semibold ${r.status === "Absent" || r.status === "On Leave" ? "text-slate-300 dark:text-slate-600" : "text-slate-700 dark:text-slate-300"}`}>
                      {r.checkOut}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{r.hours}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColor(r.status)}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusDot(r.status)}`} />
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-sm text-slate-400">No attendance records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-600">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                  p === page
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300"
                }`}
              >
                {p}
              </button>
            ))}
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-600">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
