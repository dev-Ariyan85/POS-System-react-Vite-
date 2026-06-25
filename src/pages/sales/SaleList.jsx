import { useState } from "react";
import { Search, Filter, Calendar, Eye, Download, ChevronLeft, ChevronRight, FileText } from "lucide-react";

const salesData = [
  { id: "INV-2026-001", customer: "Ariyan Ahmed", date: "25 Jun 2026", items: 3, total: 1250, method: "bKash", status: "Paid" },
  { id: "INV-2026-002", customer: "Walk-in Customer", date: "24 Jun 2026", items: 1, total: 80, method: "Cash", status: "Paid" },
  { id: "INV-2026-003", customer: "Rahat Khan", date: "24 Jun 2026", items: 5, total: 4750, method: "Card", status: "Due" },
  { id: "INV-2026-004", customer: "Jane Smith", date: "23 Jun 2026", items: 2, total: 620, method: "Nagad", status: "Partial" },
  { id: "INV-2026-005", customer: "Anik Rahman", date: "22 Jun 2026", items: 4, total: 1500, method: "Bank", status: "Paid" },
  { id: "INV-2026-006", customer: "Sadia Islam", date: "21 Jun 2026", items: 2, total: 890, method: "Cash", status: "Paid" },
  { id: "INV-2026-007", customer: "Kabir Hossain", date: "20 Jun 2026", items: 6, total: 3200, method: "bKash", status: "Due" },
];

export default function SaleList() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const perPage = 5;

  const filtered = salesData.filter((s) => {
    const matchSearch = s.id.toLowerCase().includes(search.toLowerCase()) || s.customer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === "All" || s.status === status;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const statusColor = (s) => {
    switch (s) {
      case "Paid": return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400";
      case "Partial": return "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400";
      case "Due": return "bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400";
      default: return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="space-y-4">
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
          <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="bg-transparent border-none p-0 focus:outline-none text-slate-600 dark:text-slate-300 text-xs">
              <option value="All">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Partial">Partial</option>
              <option value="Due">Due</option>
            </select>
          </div>
          <button className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            Date
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700/60 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-800/50">
                <th className="text-left py-3 px-4">Invoice</th>
                <th className="text-left py-3 px-4">Customer</th>
                <th className="text-left py-3 px-4">Date</th>
                <th className="text-center py-3 px-4">Items</th>
                <th className="text-left py-3 px-4">Payment</th>
                <th className="text-right py-3 px-4">Total</th>
                <th className="text-center py-3 px-4">Status</th>
                <th className="text-center py-3 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/40">
              {paginated.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-indigo-600 dark:text-indigo-400 text-xs">
                      <FileText className="w-3.5 h-3.5" />
                      {sale.id}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-200">{sale.customer}</td>
                  <td className="py-3 px-4 text-xs text-slate-400">{sale.date}</td>
                  <td className="py-3 px-4 text-center text-slate-600 dark:text-slate-400">{sale.items}</td>
                  <td className="py-3 px-4">
                    <span className="text-xs bg-slate-100 dark:bg-slate-700/60 px-2 py-0.5 rounded font-medium text-slate-500">{sale.method}</span>
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-slate-800 dark:text-slate-100">৳{sale.total.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColor(sale.status)}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${sale.status === "Paid" ? "bg-emerald-500" : sale.status === "Partial" ? "bg-amber-500" : "bg-rose-500"}`} />
                      {sale.status}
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
                  <td colSpan={8} className="text-center py-10 text-sm text-slate-400">No sales found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} of {filtered.length}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50">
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
            <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="p-1.5 border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-lg disabled:opacity-40 hover:bg-slate-50">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
