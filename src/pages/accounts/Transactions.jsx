import { useState } from "react";
import { Search, ArrowDownCircle, ArrowUpCircle, DollarSign, TrendingUp, TrendingDown, ChevronLeft, ChevronRight, Eye, FileText } from "lucide-react";

const transactions = [
  { id: 1, type: "Payment", desc: "INV-2026-001 - Ariyan Ahmed", amount: 1250, method: "bKash", date: "25 Jun 2026", status: "Completed" },
  { id: 2, type: "Expense", desc: "Electricity Bill - June", amount: 8500, method: "Bank", date: "25 Jun 2026", status: "Completed" },
  { id: 3, type: "Payment", desc: "INV-2026-002 - Walk-in Customer", amount: 800, method: "Cash", date: "24 Jun 2026", status: "Completed" },
  { id: 4, type: "Expense", desc: "Office Rent - June", amount: 25000, method: "Bank", date: "24 Jun 2026", status: "Completed" },
  { id: 5, type: "Payment", desc: "INV-2026-003 - Rahat Khan", amount: 4750, method: "Card", date: "24 Jun 2026", status: "Pending" },
  { id: 6, type: "Expense", desc: "Staff Lunch", amount: 3200, method: "Cash", date: "24 Jun 2026", status: "Completed" },
  { id: 7, type: "Payment", desc: "INV-2026-004 - Jane Smith", amount: 620, method: "Nagad", date: "23 Jun 2026", status: "Completed" },
  { id: 8, type: "Expense", desc: "Printer Ink Cartridge", amount: 1800, method: "bKash", date: "23 Jun 2026", status: "Completed" },
];

export default function Transactions() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const inflow = transactions.filter((t) => t.type === "Payment").reduce((s, t) => s + t.amount, 0);
  const outflow = transactions.filter((t) => t.type === "Expense").reduce((s, t) => s + t.amount, 0);

  const stats = [
    { label: "Total Inflow", value: `৳${inflow.toLocaleString()}`, icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Total Outflow", value: `৳${outflow.toLocaleString()}`, icon: TrendingDown, color: "text-rose-500", bg: "bg-rose-500/10" },
    { label: "Net Balance", value: `৳${(inflow - outflow).toLocaleString()}`, icon: DollarSign, color: inflow - outflow >= 0 ? "text-blue-500" : "text-rose-500", bg: "bg-blue-500/10" },
    { label: "Transactions", value: transactions.length, icon: FileText, color: "text-purple-500", bg: "bg-purple-500/10" },
  ];

  const filtered = transactions.filter((t) => {
    const matchSearch = t.desc.toLowerCase().includes(search.toLowerCase());
    const matchType = type === "All" || t.type === type;
    return matchSearch && matchType;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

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
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={type}
            onChange={(e) => { setType(e.target.value); setPage(1); }}
            className="bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-600 dark:text-slate-300 focus:outline-none"
          >
            <option value="All">All Types</option>
            <option value="Payment">Payments</option>
            <option value="Expense">Expenses</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Type</th>
                <th className="text-left py-3 px-4">Description</th>
                <th className="text-left py-3 px-4">Method</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-right py-3 px-4">Amount</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      t.type === "Payment" ? "text-emerald-600" : "text-rose-600"
                    }`}>
                      {t.type === "Payment" ? (
                        <ArrowDownCircle className="w-4 h-4" />
                      ) : (
                        <ArrowUpCircle className="w-4 h-4" />
                      )}
                      {t.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-200">{t.desc}</td>
                  <td className="py-3 px-4 text-xs text-slate-500">{t.method}</td>
                  <td className="py-3 px-4 text-xs text-slate-400">{t.date}</td>
                  <td className={`py-3 px-4 text-right font-bold ${
                    t.type === "Payment" ? "text-emerald-600" : "text-rose-600"
                  }`}>
                    {t.type === "Payment" ? "+" : "-"}৳{t.amount.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      t.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${t.status === "Completed" ? "bg-emerald-500" : "bg-amber-500"}`} />
                      {t.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-sm text-slate-400">No transactions found.</td>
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
