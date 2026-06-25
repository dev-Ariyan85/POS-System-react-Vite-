import { useState } from "react";
import { Search, DollarSign, CheckCircle2, Clock, AlertTriangle, ChevronLeft, ChevronRight, Eye, Download, FileText } from "lucide-react";

const payments = [
  { id: 1, invoice: "INV-2026-001", customer: "Ariyan Ahmed", amount: 1250, method: "bKash", date: "25 Jun 2026", status: "Paid" },
  { id: 2, invoice: "INV-2026-002", customer: "Walk-in Customer", amount: 800, method: "Cash", date: "24 Jun 2026", status: "Paid" },
  { id: 3, invoice: "INV-2026-003", customer: "Rahat Khan", amount: 4750, method: "Card", date: "24 Jun 2026", status: "Pending" },
  { id: 4, invoice: "INV-2026-004", customer: "Jane Smith", amount: 620, method: "Nagad", date: "23 Jun 2026", status: "Paid" },
  { id: 5, invoice: "INV-2026-005", customer: "Anik Rahman", amount: 1500, method: "Bank", date: "22 Jun 2026", status: "Overdue" },
  { id: 6, invoice: "INV-2026-006", customer: "Sadia Islam", amount: 890, method: "Cash", date: "21 Jun 2026", status: "Paid" },
  { id: 7, invoice: "INV-2026-007", customer: "Kabir Hossain", amount: 3200, method: "bKash", date: "20 Jun 2026", status: "Pending" },
];

export default function Payments() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const totalPaid = payments.filter((p) => p.status === "Paid").reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter((p) => p.status === "Pending").reduce((s, p) => s + p.amount, 0);

  const stats = [
    { label: "Total Received", value: `৳${payments.reduce((s, p) => s + p.amount, 0).toLocaleString()}`, icon: DollarSign, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Paid", value: `৳${totalPaid.toLocaleString()}`, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Pending", value: `৳${totalPending.toLocaleString()}`, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "This Month", value: payments.length, icon: FileText, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  const filtered = payments.filter((p) => {
    const matchSearch = p.invoice.toLowerCase().includes(search.toLowerCase()) || p.customer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "All" || p.status === status;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const statusColor = (s) => {
    switch (s) {
      case "Paid": return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400";
      case "Pending": return "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400";
      case "Overdue": return "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400";
      default: return "bg-slate-100 text-slate-600";
    }
  };

  const statusDot = (s) => {
    switch (s) {
      case "Paid": return "bg-emerald-500";
      case "Pending": return "bg-amber-500";
      case "Overdue": return "bg-rose-500";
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
            placeholder="Search invoice or customer..."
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
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Invoice</th>
                <th className="text-left py-3 px-4">Customer</th>
                <th className="text-left py-3 px-4">Method</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-right py-3 px-4">Amount</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-indigo-600 dark:text-indigo-400 text-xs">
                      <FileText className="w-3.5 h-3.5" />
                      {p.invoice}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-200">{p.customer}</td>
                  <td className="py-3 px-4">
                    <span className="text-xs bg-slate-100 dark:bg-slate-700/60 px-2 py-0.5 rounded font-medium text-slate-500">{p.method}</span>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-400">{p.date}</td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800 dark:text-slate-100">৳{p.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColor(p.status)}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusDot(p.status)}`} />
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-lg transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-sm text-slate-400">No payments found.</td>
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
